// The plans. One entry per A4 document. Used by build-docx.js and build-banners.js.
// Exercise rows: [name, targets, sets and reps, rest, setup].
// Every verse here was compared word for word with a J. N. Darby text source. Do not edit verse wording by hand.

const HOW_FOCUS = unit => `Do this session twice a week with at least two days between, as a focus block of six to eight weeks. Start with 2 sets of each ${unit === 'moves' ? 'move, at a level where the last 2 reps or seconds feel challenging' : 'lift, and choose a weight where the last 2 reps feel challenging'} while you keep strict form.`;
const ENOUGH = unit => `Research reviews point to about 10 or more hard sets a week for a muscle, trained at least twice a week, with little extra gain beyond about 20. At 2 sets a ${unit === 'moves' ? 'move' : 'lift'}, two sessions come to 20 sets for the area. More is not better. Recovered is better.`;
const NEED = 'A pair of adjustable dumbbells and an adjustable bench. Tighten the collars, or check the lock, before every set. No bench? Where the floor works, the setup says so.';
const BEGIN = unit => `Beginners: first two weeks, the first three ${unit} only. Then all five at 2 sets. Add a third set to the first two ${unit} only when you are recovering well.`;
const FOOD = 'Muscle is built from food and rest as much as from lifting. Eat at about your maintenance calories, or up to 10% above, with 1.6–2.2 g of protein per kilogram of body weight each day.';
const SPOT = 'You cannot choose where fat comes off: training a part builds the muscle under it, and fat leaves the whole body only when you eat below maintenance.';
const week = (focus, other) => [[focus, 1], ['Walk, breathe', 0], [other, 1], ['Walk, breathe', 0], [focus, 1], ['Walk or play', 0], ['Rest', 0]];
const numbers = (measure, how) => [
  ['Maintenance calories', 'From the Fuel page of the app, or a dietitian', '________ kcal'],
  ['Building target', 'Maintenance × 1.00 to 1.10', '________ kcal'],
  ['Daily protein', 'Body weight in kg × 1.6 to 2.2', '________ g'],
  [measure, how, '________ cm   ___ / ___']];
const focus = o => ({
  how: HOW_FOCUS(o.unit || 'lifts'), need: NEED, cover2: ['How much is enough', ENOUGH(o.unit || 'lifts')], beginners: BEGIN(o.unit || 'lifts'),
  facts: [['2', 'sessions a week'], ['5', o.unit || 'lifts'], ['2–3', 'sets of each'], [o.rest, 'rest between sets']],
  routineIntro: o.unit ? `Work through the five ${o.unit} in order. Rest as shown between sets.` : 'Do one light warm-up set first, then the five lifts in order. Rest as shown.',
  page3: { h1: 'Progression and food',
    sections: [['Double progression', o.progress || 'Stick with the same weight until you can cleanly hit the top of the rep range for every set, then increase the dumbbell weight by the smallest increment available.'],
      ['Food for building', FOOD + ' ' + SPOT]],
    callout: o.callout, week: week(o.short, o.other),
    weekNote: `Keep the rest of your body moving: on Wednesday do ${o.otherNote}.`,
    numbers: numbers(o.measure[0], o.measure[1]) },
  ...o });

module.exports = [
  { slug: 'upper-body', name: 'Upper-Body', lines: ['UPPER-BODY', 'STRENGTH PLAN'], file: 'Righteous-Build-Upper-Body-Plan',
    sub: 'Five dumbbell lifts. Two to three sessions a week. One patient step at a time.',
    cover: ['hero.jpg', '60% 55%'], strip: ['press.jpg', '50% 30%'],
    coverAlt: 'A lifter gripping a loaded barbell in warm light.', routineAlt: 'A lifter pressing two dumbbells overhead',
    how: 'Perform this routine 2 to 3 times per week on non-consecutive days. Choose a weight where the last 2 reps feel challenging while maintaining strict form.',
    facts: [['2–3', 'sessions a week'], ['5', 'dumbbell lifts'], ['3', 'sets of each'], ['45–90 s', 'rest between sets']],
    need: 'An adjustable bench and a pair of dumbbells. Resistance bands can stand in for every lift if that is what you have.',
    tailor: true,
    beginners: 'Beginners: start with 2 sets per exercise and 2 sessions a week for the first fortnight. Learn the positions before you chase weight.',
    verses: [['for bodily exercise is profitable for a little, but piety is profitable for everything, having promise of life, of the present one, and of that to come.', '1 Timothy 4:8'],
      ['but they that wait upon Jehovah shall renew [their] strength: they shall mount up with wings as eagles; they shall run, and not tire; they shall walk, and not faint.', 'Isaiah 40:31']],
    routineIntro: 'Work through the five lifts in order. Rest as shown between sets.',
    ex: [
      ['Incline Dumbbell Chest Press', 'Upper chest and front underarm', '3 sets × 8–12 reps', 'Rest 60–90 seconds', 'Set a bench to a 30–45 degree incline. Keep your feet flat, shoulder blades pinched together against the pad, and elbows tucked at roughly a 45-degree angle from your torso rather than flared straight out.'],
      ['One-Arm Dumbbell Row', 'Lats and rear armpit crease', '3 sets × 8–12 reps per side', 'Rest 60 seconds', 'Brace one hand and knee on a flat bench with your spine neutral. Pull the dumbbell toward your hip rather than your chest, driving your elbow back and squeezing your shoulder blade.'],
      ['Dumbbell Chest Fly', 'Directly stretches and contracts the outer pectoral and armpit tie-in', '3 sets × 10–15 reps', 'Rest 60 seconds', 'Lie flat on a bench holding dumbbells above your chest with palms facing each other and a slight, fixed bend in your elbows. Lower the weights out to your sides until you feel a mild stretch across your chest, then squeeze them back together.'],
      ['Overhead Dumbbell Press', 'Shoulders and upper arms', '3 sets × 8–12 reps', 'Rest 60–90 seconds', 'Stand or sit tall with your core braced and ribs tucked down. Press the weights straight overhead without arching your lower back, keeping your shoulders away from your ears.'],
      ['Lying Triceps Extension (Skullcrushers)', 'Back of the upper arm', '3 sets × 10–15 reps', 'Rest 45–60 seconds', 'Lie flat on a bench with arms extended straight over your shoulders. Hinge strictly at the elbows to lower the dumbbells toward the sides of your head, keeping your upper arms stationary.']],
    page3: { h1: 'Progression and fat loss',
      sections: [['Double progression', 'Stick with the same weight until you can cleanly hit the top of the rep range (for example 12 reps) for all 3 sets, then increase the dumbbell weight by the smallest increment available.'],
        ['Calorie deficit and protein', 'Fat loss requires burning more energy than you consume. Aim for a modest 20–25% calorie deficit alongside high daily protein intake to preserve muscle while leaning out. A common protein target is 1.6–2.2 g per kilogram of body weight each day.']],
      callout: ['Medical check', 'Normal fat pockets in the underarm are soft and symmetrical. If you ever notice a hard, painful or rapidly growing lump, have a doctor evaluate it rather than trying to exercise it away.'],
      week: [['Upper body', 1], ['Walk, breathe', 0], ['Upper body', 1], ['Walk, breathe', 0], ['Upper body', 1], ['Walk or play', 0], ['Rest', 0]],
      weekNote: 'Two sessions a week is enough to start. Keep at least one day between them.',
      numbers: [['Maintenance calories', 'From the Fuel page of the app, or a dietitian', '________ kcal'], ['Fat-loss target', 'Maintenance × 0.75 to 0.80', '________ kcal'],
        ['Daily protein', 'Body weight in kg × 1.6 to 2.2', '________ g'], ['Starting weight and date', 'Same scales, same time of day', '________ kg   ___ / ___']] } },

  focus({ slug: 'chest', name: 'Chest', short: 'Chest', lines: ['CHEST', 'STRENGTH PLAN'], file: 'Righteous-Build-Chest-Plan',
    sub: 'Five lifts for a fuller, stronger chest. Two sessions a week. One patient step at a time.',
    cover: ['bench.jpg', '45% 35%'], strip: ['press.jpg', '50% 30%'], rest: '60–90 s',
    coverAlt: 'A lifter pressing a bar from a flat bench.', routineAlt: 'A lifter pressing two dumbbells overhead',
    other: 'Rest of body', otherNote: 'the first two lifts of the Back plan and of the Legs and Glutes plan',
    verses: [['I have strength for all things in him that gives me power.', 'Philippians 4:13'],
      ['But no chastening at the time seems to be [matter] of joy, but of grief; but afterwards yields [the] peaceful fruit of righteousness to those exercised by it.', 'Hebrews 12:11']],
    ex: [
      ['Flat Dumbbell Bench Press', 'Whole chest, front of the shoulders, triceps', '2–3 sets × 8–12 reps', 'Rest 90 seconds', 'Lie on a flat bench, feet flat, shoulder blades pinched back and down. Lower the dumbbells to the sides of your chest with elbows about 45 degrees from your body, then press up and slightly in. No bench: press from the floor.'],
      ['Incline Dumbbell Press', 'Upper chest', '2–3 sets × 8–12 reps', 'Rest 60–90 seconds', 'Set the bench to 30–45 degrees. Keep your shoulder blades against the pad and your wrists stacked over your elbows. Lower under control to the upper chest and press without locking out hard.'],
      ['Dumbbell Chest Fly', 'Outer chest, under a stretch', '2 sets × 10–15 reps', 'Rest 60 seconds', 'Lie flat with the dumbbells above your chest, palms facing, elbows slightly bent and fixed. Open your arms until you feel a mild stretch across the chest, then squeeze back together. Go lighter than you think.'],
      ['Dumbbell Pullover', 'Chest and lats', '2 sets × 10–15 reps', 'Rest 60 seconds', 'Lie along the bench with both palms under the top end of one dumbbell, held above your chest. With a soft bend in the elbows, lower it back over your head until you feel a stretch, then pull it back. Keep your ribs down.'],
      ['Push-Up', 'Whole chest, shoulders, triceps, trunk', '2 sets × 8–20 reps', 'Rest 60 seconds', 'Hands just wider than your shoulders, body in one straight line from head to heels. Lower your chest to just above the floor and press away. Stop two reps before your form breaks. Easier: hands on the bench.']],
    callout: ['Body check', 'Shoulder pain at the bottom of a press or fly means shorten the range and lighten the load. Any new lump in the chest or underarm, painful or not, needs a doctor, not more training. Chest pain or tightness that is not muscle effort: stop and get medical help at once.'],
    measure: ['Chest measurement and date', 'Tape around the chest at nipple height, relaxed'] }),

  focus({ slug: 'back', name: 'Back', short: 'Back', lines: ['BACK', 'STRENGTH PLAN'], file: 'Righteous-Build-Back-Plan',
    sub: 'Five lifts for a wider, stronger back. Two sessions a week. One patient step at a time.',
    cover: ['plates.jpg', '30% 45%'], strip: ['physique.jpg', '50% 22%'], rest: '60–90 s',
    coverAlt: 'A lifter bending to load a weight plate onto a bar.', routineAlt: 'A lifter standing in a gym',
    other: 'Rest of body', otherNote: 'the first two lifts of the Chest plan and of the Legs and Glutes plan',
    verses: [['He giveth power to the faint; and to him that hath no might he increaseth strength.', 'Isaiah 40:29'],
      ['Have I not commanded thee: Be strong and courageous? Be not afraid, neither be dismayed; for Jehovah thy God is with thee whithersoever thou goest.', 'Joshua 1:9']],
    ex: [
      ['One-Arm Dumbbell Row', 'Lats', '2–3 sets × 8–12 reps per side', 'Rest 60 seconds', 'Brace one hand and knee on a flat bench with your spine neutral. Pull the dumbbell toward your hip, not your chest, driving the elbow back and squeezing the shoulder blade. No bench: brace a hand on a sturdy chair.'],
      ['Chest-Supported Incline Row', 'Mid-back and rear shoulders', '2–3 sets × 10–12 reps', 'Rest 60–90 seconds', 'Set the bench to 30–45 degrees and lie chest-down with a dumbbell in each hand. Row both elbows back, squeeze your shoulder blades together for a count of one, and lower slowly. No bench: bent-over row with a flat back.'],
      ['Dumbbell Romanian Deadlift', 'Lower back, glutes, hamstrings', '2–3 sets × 8–12 reps', 'Rest 90 seconds', 'Stand tall with the dumbbells in front of your thighs and knees soft. Push your hips back and slide the weights down your legs with a flat back until you feel your hamstrings stretch, then stand by driving your hips forward.'],
      ['Dumbbell Pullover', 'Lats, under a stretch', '2–3 sets × 10–15 reps', 'Rest 60 seconds', 'Lie along the bench with both palms under the top end of one dumbbell, held above your chest. With a soft bend in the elbows, lower it back over your head until you feel a stretch down your sides, then pull it back. Keep your ribs down.'],
      ['Reverse Fly', 'Rear shoulders and upper back', '2–3 sets × 12–15 reps', 'Rest 45–60 seconds', 'Lie chest-down on the incline bench, or hinge forward with a flat back. With light dumbbells and a slight elbow bend, raise your arms out to the sides to shoulder height, pause, and lower slowly. Do not swing.']],
    callout: ['Body check', 'Muscle tiredness across the back is normal. Sharp pain in the spine, pain that travels down a leg, or numbness in a leg or foot is not: stop and see a doctor or physiotherapist. Numbness around the groin or new trouble passing urine is an emergency.'],
    measure: ['Chest and back measurement and date', 'Tape around the chest under the armpits, relaxed'] }),

  focus({ slug: 'shoulders', name: 'Shoulders', short: 'Shoulders', lines: ['SHOULDER', 'STRENGTH PLAN'], title: 'Shoulder Strength Plan', file: 'Righteous-Build-Shoulders-Plan',
    sub: 'Five lifts for broad, healthy shoulders. Two sessions a week. One patient step at a time.',
    cover: ['press.jpg', '50% 30%'], strip: ['curl.jpg', '55% 25%'], rest: '45–90 s',
    coverAlt: 'A lifter pressing two dumbbells overhead from a bench.', routineAlt: 'A lifter curling a bar in a gym',
    other: 'Rest of body', otherNote: 'the first two lifts of the Upper-Body plan and of the Legs and Glutes plan',
    verses: [['Come to me, all ye who labour and are burdened, and I will give you rest.', 'Matthew 11:28'],
      ['Be still, and know that I am God: I will be exalted among the nations, I will be exalted in the earth.', 'Psalm 46:10']],
    ex: [
      ['Seated Dumbbell Shoulder Press', 'Front and side of the shoulders, triceps', '2–3 sets × 8–12 reps', 'Rest 60–90 seconds', 'Sit with the bench back nearly upright, ribs down and feet flat. Start with the dumbbells at ear height, elbows slightly in front of your body. Press straight up without arching your lower back, and lower under control.'],
      ['Dumbbell Lateral Raise', 'Side of the shoulders', '2–3 sets × 12–15 reps', 'Rest 45–60 seconds', 'Stand tall with light dumbbells at your sides and a slight elbow bend. Raise your arms out to the sides until your hands reach shoulder height, pause, and lower slowly. Lead with the elbows. Do not shrug or swing.'],
      ['Incline Row, Elbows Wide', 'Rear and side of the shoulders, upper back', '2–3 sets × 10–12 reps', 'Rest 60 seconds', 'Set the bench to 45 degrees and lie chest-down. Row the dumbbells with your elbows flared out wide, level with your shoulders, and squeeze at the top. No bench: hinge forward with a flat back.'],
      ['Seated Rear Lateral Raise', 'Rear of the shoulders', '2–3 sets × 12–15 reps', 'Rest 45–60 seconds', 'Sit on the end of the bench and lean forward until your chest is near your thighs. With light dumbbells under your legs and a slight elbow bend, raise your arms out to the sides, pause, and lower slowly.'],
      ['Dumbbell Shrug', 'Upper back and neck line', '2–3 sets × 10–15 reps', 'Rest 45–60 seconds', 'Stand tall with a dumbbell in each hand and arms straight. Lift your shoulders straight up toward your ears, hold for a count of one, and lower slowly. Do not roll your shoulders.']],
    callout: ['Body check', 'A pinch at the top of a press or raise means lower the weight and stop just short of the painful point. Pain that wakes you at night, a painful click, or weakness lifting your arm should be seen by a doctor or physiotherapist.'],
    measure: ['Shoulder measurement and date', 'Tape around both shoulders at their widest'] }),

  focus({ slug: 'arms', name: 'Arms', short: 'Arms', lines: ['ARM', 'STRENGTH PLAN'], title: 'Arm Strength Plan', file: 'Righteous-Build-Arms-Plan',
    sub: 'Five lifts for stronger biceps and triceps. Two sessions a week. One patient step at a time.',
    cover: ['curl.jpg', '60% 28%'], strip: ['bench.jpg', '45% 35%'], rest: '45–60 s',
    coverAlt: 'A lifter curling a bar in a gym.', routineAlt: 'A lifter pressing a bar from a flat bench',
    other: 'Rest of body', otherNote: 'the first two lifts of the Upper-Body plan and of the Legs and Glutes plan',
    verses: [['A wise man is strong, and a man of knowledge increaseth strength.', 'Proverbs 24:5'],
      ['Whatsoever ye do, labour at it heartily, as [doing it] to the Lord, and not to men;', 'Colossians 3:23']],
    ex: [
      ['Concentration Curl', 'Biceps', '2–3 sets × 8–12 reps per arm', 'Rest 45–60 seconds', 'Sit on the bench with your feet wide. Rest the back of your upper arm against the inside of your thigh and let the dumbbell hang. Curl it toward your shoulder without moving the upper arm, squeeze, and lower slowly.'],
      ['Hammer Curl', 'Outer upper arm and forearm', '2–3 sets × 10–12 reps', 'Rest 45–60 seconds', 'Stand tall with a dumbbell in each hand, palms facing your thighs. Keep your elbows pinned to your sides and curl both weights up with the palms still facing each other. Lower under control. Do not lean back.'],
      ['Lying Triceps Extension', 'Back of the upper arm', '2–3 sets × 10–15 reps', 'Rest 45–60 seconds', 'Lie flat with your arms straight over your shoulders. Bend only at the elbows to lower the dumbbells beside your head, keeping your upper arms still, then straighten. No bench: lie on the floor.'],
      ['Overhead Triceps Extension', 'Back of the upper arm, under a stretch', '2–3 sets × 10–15 reps', 'Rest 45–60 seconds', 'Sit upright with both palms under the top end of one dumbbell, held above your head. Keep your elbows close to your ears and lower the weight behind your head, then press it back up. Keep your ribs down and your lower back still.'],
      ['Close-Hand Push-Up', 'Triceps and chest', '2–3 sets × 6–15 reps', 'Rest 60 seconds', 'Set your hands under your shoulders, a little narrower than usual, and keep your elbows close to your ribs. Hold one straight line from head to heels, lower your chest to the floor, and press away. Easier: do it from your knees or with hands on the bench.']],
    callout: ['Body check', 'Go lighter and slower than you expect. Pain on the inside or outside of the elbow means rest that lift for a week and come back lighter. If it returns, see a physiotherapist. Numbness or tingling in the hands or fingers, especially at night, should be checked by a doctor.'],
    measure: ['Upper-arm measurement and date', 'Tape around the upper arm, relaxed'] }),

  focus({ slug: 'legs-and-glutes', name: 'Legs and Glutes', short: 'Legs', lines: ['LEGS AND GLUTES', 'STRENGTH PLAN'], file: 'Righteous-Build-Legs-and-Glutes-Plan',
    sub: 'Five lifts for strong legs and hips. Two sessions a week. One patient step at a time.',
    cover: ['hero.jpg', '25% 70%'], strip: ['plates.jpg', '30% 55%'], rest: '60–90 s',
    need: 'A pair of adjustable dumbbells, an adjustable bench, a sturdy step and a wall. Tighten the collars, or check the lock, before every set. No bench? Where the floor works, the setup says so.',
    coverAlt: 'A lifter gripping a loaded barbell at shin height.', routineAlt: 'A lifter bending to load a weight plate onto a bar',
    other: 'Upper body', otherNote: 'the Upper-Body plan',
    verses: [['For God has not given us a spirit of cowardice, but of power, and of love, and of wise discretion.', '2 Timothy 1:7'],
      ['I beseech you therefore, brethren, by the compassions of God, to present your bodies a living sacrifice, holy, acceptable to God, [which is] your intelligent service.', 'Romans 12:1']],
    ex: [
      ['Goblet Squat', 'Front of the thighs and glutes', '2–3 sets × 8–12 reps', 'Rest 90 seconds', 'Hold one dumbbell upright against your chest, feet just wider than your hips. Sit down between your heels with your chest tall and knees tracking over your toes, as low as you can keep your heels down, then stand.'],
      ['Dumbbell Romanian Deadlift', 'Hamstrings and glutes', '2–3 sets × 8–12 reps', 'Rest 90 seconds', 'Stand tall with the dumbbells in front of your thighs and knees soft. Push your hips back and slide the weights down your legs with a flat back until you feel your hamstrings stretch, then stand by driving your hips forward.'],
      ['Bulgarian Split Squat', 'Thighs and glutes, one leg at a time', '2–3 sets × 8–10 reps per leg', 'Rest 60–90 seconds', 'Stand a long step in front of the bench, top of your back foot on it. Lower straight down until your front thigh is near level, then drive up through the front heel. Learn it unweighted, a hand on a wall. Easier: both feet on the floor.'],
      ['Dumbbell Hip Thrust', 'Glutes', '2–3 sets × 10–15 reps', 'Rest 60 seconds', 'Push the bench against a wall. Sit on the floor with your shoulder blades against its side, holding a dumbbell across your hips. Drive through your heels to lift your hips level with your knees, squeeze, and lower. No bench: bridge from the floor.'],
      ['Single-Leg Calf Raise', 'Calves', '2–3 sets × 10–15 reps per leg', 'Rest 45 seconds', 'Stand on one foot on the edge of a sturdy step, heel hanging off and a hand on a wall. Rise as high as you can, pause, and lower your heel slowly below the step. Add a dumbbell in the same-side hand later. Easier: both feet.']],
    progress: 'Stay at the same weight until every set reaches the top of the rep range, then go up by the smallest increment. If your dumbbells get too light, lower for three seconds.',
    callout: ['Body check', 'Sore thighs and glutes for two or three days are normal at first. Sharp knee pain, a knee that swells or gives way, or back pain on the Romanian deadlift is not: stop and see a physiotherapist. A calf that is painful, swollen and warm needs a doctor the same day.'],
    measure: ['Thigh measurement and date', 'Tape around the mid-thigh, relaxed'] }),

  focus({ slug: 'core', name: 'Core', short: 'Core', lines: ['CORE', 'STRENGTH PLAN'], file: 'Righteous-Build-Core-Plan',
    sub: 'Five moves for a strong, steady middle. Two sessions a week. One patient step at a time.',
    cover: ['physique.jpg', '50% 30%'], strip: ['rack.jpg', '50% 60%'], rest: '45 s', unit: 'moves',
    coverAlt: 'A lifter standing in a gym.', routineAlt: 'A rack of dumbbells in a gym',
    other: 'Rest of body', otherNote: 'the first two lifts of the Upper-Body plan and of the Legs and Glutes plan',
    verses: [['I will praise thee, for I am fearfully, wonderfully made. Marvellous are thy works; and [that] my soul knoweth right well.', 'Psalm 139:14'],
      ['Do ye not know that your body is [the] temple of the Holy Spirit which [is] in you, which ye have of God; and ye are not your own? for ye have been bought with a price: glorify now then God in your body.', '1 Corinthians 6:19-20']],
    ex: [
      ['Dead Bug', 'Deep abdominal muscles and control', '2–3 sets × 8–10 reps per side', 'Rest 45 seconds', 'Lie on your back with arms straight up and knees bent over your hips. Press your lower back gently into the floor. Slowly lower one arm and the opposite leg toward the floor, return, and change sides. Stop if your back lifts.'],
      ['Forearm Plank', 'Front of the trunk', '2–3 sets × 20–45 seconds', 'Rest 45 seconds', 'Rest on your forearms and toes with elbows under your shoulders. Hold one straight line from head to heels, squeeze your glutes and breathe steadily. End the set when your hips sag. Easier: knees on the floor.'],
      ['Side Plank', 'Sides of the trunk', '2–3 sets × 15–30 seconds per side', 'Rest 45 seconds', 'Lie on your side with your elbow under your shoulder and your feet stacked. Lift your hips until your body is one straight line and hold, breathing steadily. Easier: bend your knees and hold from the lower knee.'],
      ['Reverse Crunch', 'Lower abdominal muscles', '2–3 sets × 10–15 reps', 'Rest 45 seconds', 'Lie on your back with knees bent over your hips and hands by your sides. Curl your hips off the floor to bring your knees toward your chest, then lower slowly. Use your abdominals, not a swing of the legs.'],
      ['Suitcase Carry', 'Sides of the trunk and grip', '2–3 sets × 20–30 steps per side', 'Rest 45 seconds', 'Hold one heavy dumbbell at your side like a suitcase. Stand tall and walk slowly without leaning toward or away from the weight, shoulders level. Change hands and repeat. No room: march on the spot.']],
    progress: 'For reps, stay at the same level until every set reaches the top of the range. For holds, add five seconds a week to the top of the range, then make the position harder. Add weight last.',
    callout: ['Body check', 'Breathe throughout; do not hold your breath, especially with high blood pressure. Back pain during a move: make it easier or stop. A bulge near the groin or navel when you strain needs a doctor. Pregnant, recently given birth or had abdominal surgery: ask a doctor first.'],
    measure: ['Waist measurement and date', 'Tape around the waist at the navel, relaxed'] }),
];
