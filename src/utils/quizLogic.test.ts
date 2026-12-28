import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDiagnosis,
  calculateBMI,
  calculateDailyWaterLiters,
  classifyBMI,
  getProgressPercent,
  INITIAL_ANSWERS,
  normalizePersistedAnswers,
  parseNumericInput,
  toggleMultiOption,
  validateLeadForm,
  validateStepInput,
} from './quizLogic';

test('parseNumericInput handles Brazilian decimal comma and rejects garbage', () => {
  assert.equal(parseNumericInput('78,5'), 78.5);
  assert.equal(parseNumericInput('172'), 172);
  assert.equal(Number.isNaN(parseNumericInput('')), true);
  assert.equal(Number.isNaN(parseNumericInput('abc')), true);
});

test('calculateBMI and classifyBMI return accurate clinical bands', () => {
  const bmi = calculateBMI(90, 175);
  assert.equal(bmi, 29.4);
  const classification = classifyBMI(bmi);
  assert.equal(classification.urgency, 'alta');

  const normalBmi = calculateBMI(62, 165);
  assert.equal(normalBmi, 22.8);
  assert.equal(classifyBMI(normalBmi).urgency, 'moderada');
});

test('calculateDailyWaterLiters scales by weight and activity level', () => {
  assert.equal(calculateDailyWaterLiters(80, 'sedentario'), 2.8);
  assert.equal(calculateDailyWaterLiters(80, 'ativo'), 3.4);
});

test('getProgressPercent clamps cleanly across the 10 steps', () => {
  assert.equal(getProgressPercent(1, 10), 10);
  assert.equal(getProgressPercent(5, 10), 50);
  assert.equal(getProgressPercent(10, 10), 100);
  assert.equal(getProgressPercent(99, 10), 100);
});

test('toggleMultiOption adds and removes options cleanly', () => {
  const added = toggleMultiOption([], 'secar_barriga');
  assert.deepEqual(added, ['secar_barriga']);

  const addedTwo = toggleMultiOption(added, 'desinchar');
  assert.deepEqual(addedTwo, ['secar_barriga', 'desinchar']);

  const removed = toggleMultiOption(addedTwo, 'secar_barriga');
  assert.deepEqual(removed, ['desinchar']);
});

test('normalizePersistedAnswers migrates legacy single-select fields to arrays', () => {
  const migrated = normalizePersistedAnswers({
    gender: 'mulher',
    goal: 'secar_barriga',
    sabotador: 'ansiedade_noite',
    history: 'efeito_sanfona',
  });

  assert.deepEqual(migrated.goals, ['secar_barriga']);
  assert.deepEqual(migrated.sabotadores, ['ansiedade_noite']);
  assert.deepEqual(migrated.histories, ['efeito_sanfona']);
});

test('validateStepInput blocks empty multi-select steps and invalid metrics', () => {
  const step1Empty = validateStepInput(1, INITIAL_ANSWERS);
  assert.equal(step1Empty.valid, false);
  assert.ok(step1Empty.errors.gender);

  assert.equal(validateStepInput(3, INITIAL_ANSWERS).valid, false);
  assert.equal(validateStepInput(3, { ...INITIAL_ANSWERS, goals: ['secar_barriga', 'desinchar'] }).valid, true);

  assert.equal(validateStepInput(6, INITIAL_ANSWERS).valid, false);
  assert.equal(
    validateStepInput(6, { ...INITIAL_ANSWERS, sabotadores: ['ansiedade_noite', 'falta_tempo'] }).valid,
    true
  );

  assert.equal(validateStepInput(7, INITIAL_ANSWERS).valid, false);
  assert.equal(
    validateStepInput(7, { ...INITIAL_ANSWERS, histories: ['efeito_sanfona', 'nao_mantem_rotina'] }).valid,
    true
  );

  const step2Invalid = validateStepInput(2, {
    ...INITIAL_ANSWERS,
    weightKg: '15',
    heightCm: '90',
  });
  assert.equal(step2Invalid.valid, false);
  assert.ok(step2Invalid.errors.weightKg);
  assert.ok(step2Invalid.errors.heightCm);

  const step2Valid = validateStepInput(2, {
    ...INITIAL_ANSWERS,
    weightKg: '82,5',
    heightCm: '170',
  });
  assert.equal(step2Valid.valid, true);

  const step10InvalidGoal = validateStepInput(10, {
    ...INITIAL_ANSWERS,
    weightKg: '80',
    targetWeightKg: '85',
    commitment: 'total_hoje',
  });
  assert.equal(step10InvalidGoal.valid, false);
  assert.ok(step10InvalidGoal.errors.targetWeightKg);

  const step10Valid = validateStepInput(10, {
    ...INITIAL_ANSWERS,
    weightKg: '80',
    targetWeightKg: '72',
    commitment: 'total_hoje',
  });
  assert.equal(step10Valid.valid, true);
});

test('validateLeadForm enforces name, email, and Brazilian WhatsApp length', () => {
  const bad = validateLeadForm('A', 'invalido', '123');
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.whatsapp);

  const good = validateLeadForm('Mariana Costa', 'mariana@exemplo.com.br', '(11) 99888-7766');
  assert.equal(good.valid, true);
});

test('buildDiagnosis handles multiple goals and sabotadores accurately', () => {
  const result = buildDiagnosis({
    gender: 'homem',
    weightKg: '96',
    heightCm: '178',
    goals: ['secar_barriga', 'energia_saude'],
    lifestyle: 'sedentario',
    waterIntake: 'menos_1l',
    sabotadores: ['fome_descontrolada', 'ansiedade_noite'],
    histories: ['efeito_sanfona', 'nao_mantem_rotina'],
    bloating: 'todo_dia',
    chiaAwareness: 'nao_conheco',
    targetWeightKg: '84',
    commitment: 'total_hoje',
  });

  assert.equal(result.gender, 'homem');
  assert.equal(result.bmi.value, 30.3);
  assert.equal(result.totalToLose, 12);
  assert.equal(result.dailyWaterTargetLiters, 3.4);
  assert.equal(result.selectedGoalsLabels.length, 2);
  assert.equal(result.blockers.length, 2);
  assert.match(result.dailyChiaProtocol.evening, /18h30/);
  assert.ok(result.waterDeficitLiters > 2);
  assert.equal(result.projection.length, 7);
  assert.ok(result.projection[6].withChia < result.projection[0].withChia);
  assert.match(result.headline, /eliminar/);
});
