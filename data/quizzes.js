const quizzes = {
  cprQuiz: {
    title: "CPR Knowledge Quiz",
    questions : [
      {
        question: 'How long should you check for breathing while performing CPR?',
        options: ['Do not check for breathing, continue chest compressions', '2 seconds', '5 seconds', 'No longer than 10 seconds'],
        answer: 'No longer than 10 seconds',
      },
      {
        question: 'When you try to give an unresponsive adult a rescue breath and the chest does not appear to rise, what would you do next?',
        options: ['Perform abdominal thrusts', 'Begin CPR', 'Go call 911', 'Repeat the head tilt/chin lift maneuver and attempt the breath again'],
        answer: 'Repeat the head tilt/chin lift maneuver and attempt the breath again',
      },
      {
        question: 'After finding someone who is unresponsive, has a pulse but does not appear to be breathing, you find you are unable to give them CPR, what do you do next?',
        options: ['Begin CPR', 'Repeat the head tilt/chin lift maneuver and attempt the breath again', 'Abdominal thrusts', 'Heimlich maneuver'],
        answer: 'Repeat the head tilt/chin lift maneuver and attempt the breath again',
      },
      {
        question: 'Arriving first to the scene, you find an unresponsive person with no pulse that has thrown up. You feel CPR is not something you are comfortable giving them. What would be the next best thing for you to do?',
        options: ['Wipe off the face or cover with a shirt', 'Compression only CPR', 'Go and get help', 'Do not initiate resuscitation'],
        answer: 'Compression only CPR',
      },
      {
        question: 'After finding an unresponsive child, yelling for help, and confirming the child is not breathing what would be your next course of action?',
        options: ['Leave the child and search for an AED', 'Deliver rescue breaths as most cardiac arrest occur due to breathing problems', 'Begin back blows and chest thrusts', 'Deliver 30 chest compressions'],
        answer: 'Deliver 30 chest compressions',
      },
    ],
  },
  bleedingQuiz:{
    title:"Bleeding First Aid Quiz",
    questions:[
      {
        question: 'True or false: if someone is bleeding a lot, there will be too much blood for a plaster.',
        options: ['True', 'False'],
        answer: 'True',
      },
      {
        question: 'If someone is bleeding a lot, what do we need to do?',
        options: ['Wash it', 'Press on it hard', 'Keep it still and supported'],
        answer: 'Press on it hard',
      },
      {
        question: 'Which of these items could be used to press hard on a bleed?',
        options: ['Our hand', 'T-shirt', 'Tea-towel', 'All of the above'],
        answer: 'All of the above',
      },
      {
        question: 'How long should we press on a bleed for?',
        options: ['Until you get tired', '5 minutes','Until help arrives'],
        answer: 'Until help arrives',
      },
      {
        question: 'If something is stuck in the cut, what should we do?',
        options: ['Leave it in the cut and press down hard on top of it', 'Leave it in the cut and press down hard around it','Take it out and press down hard'],
        answer: 'Leave it in the cut and press down hard around it',
      },
    ],
  },
  emergencyQuiz:{
    title:"Emergency Planning and Preparedness Quiz",
    questions:[
      {
        question: 'Why is emergency preparedness important?',
        options: ['Reduces the amount of damage or losses', 'Reduces unexpected costs due to damage', 'Lessens the severity or amount of injuries', 'Helps return to full capacity and operations faster','All of the above'],
        answer: 'All of the above',
      },
      {
        question: 'All of these are types of emergencies except:',
        options: ['Hurricanes', 'Rain', 'Civil disturbances','Power outages'],
        answer: 'Rain',
      },
      {
        question: 'Which of the following may make an emergency situation worse?',
        options: ["A lack of information regarding the facility's Emergency Action Plan", 'A poorly created Emergency Action Plan', 'Confusion or panic', 'All of the above'],
        answer: 'All of the above',
      },
      {
        question: 'An emergency kit should include all of the following except:',
        options: ['Non-perishable foods', 'Water','Electric can opener (for food)','Flashlight'],
        answer: 'Electric can opener (for food)',
      },
      {
        question: 'A home emergency kit should contain enough supplies to last how many days',
        options: ['One', 'Three','Five','Seven'],
        answer: 'Three',
      },      
    ],
  },
  asthmaQuiz:{
    title:"Asthma First Aid Quiz",
    questions:[
      {
        question: 'Which of these is not a sign someone is having an asthma attack?',
        options: ['They may find breathing difficult.', 'They may make a wheezing sound.', 'They may have a bump on their head.', 'They may cough a lot.'],
        answer: 'They may have a bump on their head.',
      },
      {
        question: 'Which of these does someone with asthma use when they have an asthma attack?',
        options: ['A breather', 'An ice-pack', 'An inhaler','A plaster'],
        answer: 'An inhaler',
      },
      {
        question: 'If someone is having an asthma attack, what is the most important thing to do to help them?',
        options: ['Give them something to eat.', 'Help them to use their inhaler.', 'Give them a hug.', 'Wrap a blanket around them.'],
        answer: 'Help them to use their inhaler.',
      },
      {
        question: 'True or false: If someone is having an asthma attack, it is important to help them stay calm.',
        options: ['True', 'False'],
        answer: 'True',
      },
      {
        question: 'If using an inhaler doesn’t make an asthma attack get better we may need to…',
        options: ['Leave them alone to calm down.', 'Get an adult to call 999.','Help them lie down.','Give them a drink.'],
        answer: 'Get an adult to call 999.',
      },     
    ],
  },
  headQuiz:{
    title:"Head Injury First Aid Quiz",
    questions:[
      {
        question: 'If someone has bumped their head, which of these is not a sign of a head injury?',
        options: ['A bump', 'Sneezing', 'A headache', 'Pain on their head'],
        answer: 'Sneezing',
      },
      {
        question: 'What should we do to help someone who has hurt their head?',
        options: ['Hold something cold to the injury.', 'Roll them on to their side.', 'Hold something warm to the injury.'],
        answer: 'Hold something cold to the injury.',
      },
      {
        question: 'What would be best to hold to someone’s head if they have hurt it?',
        options: ['Frozen peas wrapped in a tea towel', 'A cushion', 'A wet paper towel'],
        answer: 'Frozen peas wrapped in a tea towel',
      },
      {
        question: 'If someone has hurt their head and we have found some frozen peas wrapped in a tea towel to hold against it, what else should we do?',
        options: ['Watch TV', 'Do your homework','Tell an adult and keep an eye on them'],
        answer: 'Tell an adult and keep an eye on them',
      },
      {
        question: 'True or false? If someone has hurt their head and starts to vomit or gets sleepy or confused, we should call 999.',
        options: ['True', 'False'],
        answer: 'True',
      },     
    ],
  },
}

export default quizzes;