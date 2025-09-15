export const SAMPLE_FORMS = [
    {
        id: 1,
        title: 'IEEE Xtreme',
        description: 'Participation form for IEEE Xtreme event',
        questions: [
            { id: 'q1', type: 'text', question: 'Enter registration number *', placeholder: '41242131xyz' },
            { id: 'q2', type: 'radio', question: 'Which year you belong to? *', options: ['1st year', '2nd year', '3rd year', '4th year'] },
            { id: 'q3', type: 'text', question: "Enter e-mail ID of the team leader *", placeholder: '41242131xyz@gmail.com' }
        ]
    },
    {
        id: 2,
        title: 'IEEE Yesist',
        description: 'Participation form for IEEE Yesist event',
        questions: [
            { id: 'q1', type: 'text', question: 'Team name' }
        ]
    },
    {
        id: 3,
        title: 'IEEE technovita',
        description: 'Participation form for IEEE technovita',
        questions: [
            { id: 'q1', type: 'text', question: 'Team leader name' }
        ]
    }
];

export default SAMPLE_FORMS;
