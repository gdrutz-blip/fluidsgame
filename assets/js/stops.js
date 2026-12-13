/*
 * Deep Dive: the stops on the sub's dive, in unit order.
 * Each stop belongs to one lesson of Unit 4: Fluids (Strand C).
 * A stop opens once the class has been taught up to that lesson.
 *
 * Lesson numbers follow the Fluids lesson files:
 *   Lessons 1 to 7: properties of fluids, density and buoyancy
 *   Lesson 8 is the Fluids Escape Room, a review day before the Mid-Unit Quiz. Its stop is a
 *   checkpoint that borrows questions from the lesson stops (nothing from the quiz).
 *   Lesson 9 is the Mid-Unit Quiz, so it has no stop.
 *   Lessons 10 to 15: compressibility, pressure, fluid power, living things and spills
 *   Lessons 16 to 25 are the Pneumatic Construction Challenge. Lesson 17 (skills and safety)
 *   has a stop, and Lesson 24 (test, improve and pitch) is the final whole-unit stop.
 *   Lessons 16 and 18 to 23 are launch, planning and build days, and Lesson 25 is the fair,
 *   so they have no stop. There is no unit test.
 *
 * Checkpoints (with a `from` list) borrow one question from each stop they name,
 * or `per` questions from each when the list is short.
 * detours: what happens to the sub when an answer knocks it off course.
 */
(function () {
  'use strict';
  var DD = window.DD = window.DD || {};

  DD.LAST_LESSON = 24;

  DD.STOPS = [
    {
      id: 'particles', lesson: 1, icon: '⚛️', name: 'Particle Check', topic: 'The particle theory of matter',
      lessonTitle: 'The Particle Theory of Matter',
      intro: 'Your sub slips under the surface. First question: what is everything around you made of, and what are its particles doing?',
      detours: [
        'The crew said the particles in the sub’s steel hull stand perfectly still. They vibrate in place, so the sub shook off course.',
        'The heater warmed the cabin and the crew thought the air particles grew bigger. They move faster and spread out; they don’t grow.'
      ]
    },
    {
      id: 'fluid', lesson: 2, icon: '💧', name: 'Fluid or Not?', topic: 'What a fluid is, and why fluids flow',
      lessonTitle: 'What Is a Fluid?',
      intro: 'Water outside the hull, air inside it: both are fluids. What makes something a fluid?',
      detours: [
        'The sub tried to pump sand through its pipes. Each grain is a tiny solid, so the pipe jammed.',
        'The crew called the ice on the surface a fluid and steered straight into it.'
      ]
    },
    {
      id: 'viscosity', lesson: 3, icon: '🍯', name: 'Thick and Thin', topic: 'Viscosity and flow rate',
      lessonTitle: 'Viscosity and Flow Rate',
      intro: 'Some fluids pour fast and some ooze. How thick is it, and how many millilitres flow past each second?',
      detours: [
        'The sub’s cold engine oil got as thick as honey, and the pumps slowed right down.',
        'A kink in the sub’s hose cut the flow, and the sub drifted off course.'
      ]
    },
    {
      id: 'density', lesson: 4, icon: '⚖️', name: 'Pack It In', topic: 'Mass, volume and density',
      lessonTitle: 'Mass, Volume and Density',
      intro: 'Same space, different mass. How tightly is the matter packed in?',
      detours: [
        'The crew read the graduated cylinder from above, misread the meniscus and loaded the wrong amount.',
        'The crew mixed up mass and volume and packed the cargo hold wrong.'
      ]
    },
    {
      id: 'calc', lesson: 5, icon: '🧮', name: 'Density Math', topic: 'D = m ÷ V, and finding mass or volume',
      lessonTitle: 'Calculating Density',
      intro: 'Cover what you want to find. Formula first, then the numbers with units, then an answer with a unit.',
      detours: [
        'The navigator divided volume by mass, and the sub dropped the wrong way.',
        'The sub’s log shows an answer with no unit. Was that g, mL or g/mL?'
      ]
    },
    {
      id: 'lab', lesson: 6, icon: '🧪', name: 'The Density Lab', topic: 'Measuring and graphing mass and volume',
      lessonTitle: 'Mass-to-Volume Lab',
      intro: 'A graduated cylinder, a balance and three liquids. Does the amount of a liquid change its density?',
      detours: [
        'The crew forgot to subtract the mass of the empty cylinder.',
        'Corn syrup clung to the cylinder walls, and the reading came out wrong.'
      ]
    },
    {
      id: 'buoyancy', lesson: 7, icon: '🛟', name: 'Sink or Float?', topic: 'Buoyant force and density',
      lessonTitle: 'Sink or Float? Buoyancy',
      intro: 'This is how your sub dives: float, sink or hover? Compare the object’s density with the fluid’s.',
      detours: [
        'The sub’s ballast tank filled too fast and it sank past the stop.',
        'The crew blew out too much water, and the sub popped up to the surface.'
      ]
    },
    {
      id: 'checkpoint', lesson: 8, icon: '🔐', name: 'Escape Hatch', topic: 'Mixed review of Lessons 1 to 7',
      lessonTitle: 'Fluids Escape Room', boss: true,
      from: ['particles', 'fluid', 'viscosity', 'density', 'calc', 'lab', 'buoyancy'],
      intro: 'The Mid-Unit Quiz is coming up. To open the escape hatch, answer one question from each of the first seven stops.',
      detours: [
        'The hatch is still locked. Check the clue and try again.',
        'A current pushed the sub sideways. Steer back and keep going.'
      ]
    },
    {
      id: 'squeeze', lesson: 10, icon: '🧽', name: 'Squeeze Test', topic: 'Compressibility of gases and liquids',
      lessonTitle: 'Compressibility',
      intro: 'Seal a syringe of air and push. Now try a syringe of water. Which one can be squeezed?',
      detours: [
        'An air bubble got into the sub’s brake lines, and the controls went spongy.',
        'The crew tried to squeeze the sub’s water tank into less space. Liquids barely squish.'
      ]
    },
    {
      id: 'heat', lesson: 11, icon: '🌡️', name: 'Heat and Squeeze', topic: 'Pressure, volume and temperature of a gas',
      lessonTitle: 'Pressure, Volume and Temperature',
      intro: 'Heat a gas, cool a gas, squeeze a gas. What happens to its pressure and its volume?',
      detours: [
        'The sub dove into icy water, the air in a sealed bottle cooled, and the bottle crumpled.',
        'Someone left a spray can beside the sub’s heater. Heat raises the pressure inside a rigid can.'
      ]
    },
    {
      id: 'pressure', lesson: 12, icon: '📌', name: 'Pressure Point', topic: 'P = F ÷ A, Pascal’s law and two pistons',
      lessonTitle: 'Pressure and Pascal’s Law',
      intro: 'Pressure is force ÷ area. Push on a trapped fluid, and the pressure spreads through all of it.',
      detours: [
        'The crew pushed the big syringe and expected more force out of the small one. Swap ends!',
        'The pressure gauge was labelled in newtons. Pressure is force ÷ area: N/cm².'
      ]
    },
    {
      id: 'power', lesson: 13, icon: '🏗️', name: 'Air or Oil?', topic: 'Pneumatic and hydraulic systems',
      lessonTitle: 'Pneumatics and Hydraulics at Work',
      intro: 'Pneumatic systems use air; hydraulic systems use oil. Which one is right for the job?',
      detours: [
        'The sub’s hydraulic arm sprang a leak, and oil spread into the water.',
        'The crew used air to hold a heavy hatch still. The air squished and the hatch sagged.'
      ]
    },
    {
      id: 'living', lesson: 14, icon: '🫀', name: 'Body and Machine', topic: 'Fluids in living things and machines',
      lessonTitle: 'Fluids in Living Things and Machines',
      intro: 'Hearts and pumps, veins and pipes. Living things and machines solve the same fluid problems.',
      detours: [
        'A check valve failed, and water flowed backward through the sub’s pipes.',
        'A pipe clogged up, and the sub’s pump had to push much harder.'
      ]
    },
    {
      id: 'spills', lesson: 15, icon: '🛢️', name: 'Spill Response', topic: 'Impacts of fluid technology and spills',
      lessonTitle: 'Fluid Technology and Spills',
      intro: 'Fluid technologies power our lives. When oil spills, who is affected, and why is the cleanup so hard?',
      detours: [
        'Waves pushed the oil right over the boom, and the slick kept spreading.',
        'Cold water made the spilled oil thicker, and the skimmer clogged.'
      ]
    },
    {
      id: 'syringe', lesson: 17, icon: '🔧', name: 'Syringe Skills', topic: 'Pneumatics in the project, and safety',
      lessonTitle: 'Pneumatic Challenge: Skills and Safety',
      intro: 'Back at base, build the controls: pre-load the syringes, connect the tubing and stay safe at the glue station.',
      detours: [
        'The tubing popped off a syringe tip, and the trapped air leaked out.',
        'The crew forgot to push the moving plunger in before connecting, so the arm barely moved.'
      ]
    },
    {
      id: 'home', lesson: 24, icon: '🏆', name: 'Fair Ready', topic: 'Pitch science words, test data and the whole unit',
      lessonTitle: 'Pneumatic Challenge: Test, Improve and Pitch Practice', boss: true, from: 'all',
      intro: 'The last stop. Read the test and lab data, use your pitch science words, then a mix from the whole unit.',
      detours: [
        'The sub circled the fair table once more. One more try.',
        'You’re nearly at the bottom. Check your units and keep going.'
      ]
    }
  ];

  DD.stopById = function (id) {
    for (var i = 0; i < DD.STOPS.length; i++) if (DD.STOPS[i].id === id) return DD.STOPS[i];
    return null;
  };
})();
