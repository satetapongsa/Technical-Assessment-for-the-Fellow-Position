const ID = 'en';
const q = (n, text, options, extra = {}) => ({ id: `${ID}-${n}`, n, type: 'single', q: text, options, ...extra });

const part1 = [
  q(1, 'Juan _____ in the library this morning.', ['is study', 'studying', 'are studying', 'is studying']),
  q(2, 'Alicia, _____ the windows please. It\'s too hot in here.', ['opens', 'will opened', 'open', 'opened']),
  q(3, 'The movie was _____ the book.', ['as good as', 'good as', 'as', 'as good']),
  q(4, 'Eli\'s hobbies include jogging, swimming, and _____ .', ['climb mountains', 'to climb', 'climbing mountains', 'to climb mountains']),
  q(5, 'Mr.Hawkins requests that someone _____ the data by fax immediately.', ['sends', 'sent', 'send', 'to send']),
  q(6, 'Who is _____ , Marina or Sachiko?', ['tall', 'the tallest', 'tallest', 'taller']),
  q(7, 'The concert will begin _____ fifteen minutes.', ['in', 'on', 'at', 'for']),
  q(8, 'I have only a _____ Christmas cards left to write.', ['few', 'little', 'much', 'amount of']),
  q(9, 'Each of the Olympic athletes _____ for months, even years.', ['have trained', 'has trained', 'are training', 'train']),
  q(10, 'Maria _____ never late for work.', ['is', 'are', 'do', 'does']),
  q(11, 'The Company will upgrade _____ computer information systems next month.', ['it\'s', 'its', 'their', 'theirs']),
  q(12, 'Cheryl likes apples, _____ she does not like oranges.', ['but', 'so', 'because', 'or']),
  q(13, 'You were _____ the New York office before 2 p.m.', ['supposed to call', 'supposed calling', 'suppose to call', 'supposing call']),
  q(14, 'When I graduate from college next June, I _____ a student here for five years.', ['will have been', 'will be', 'have been', 'was']),
  q(15, 'Ms.Guth _____ rather not invest that money in the stock market.', ['would', 'will', 'does', 'is']),
];

const wrong = (n, text, parts) => q(n, text, parts);
const part2 = [
  wrong(16, 'The majority to the news is about violence or scandal.', ['majority', 'to', 'is', 'about']),
  wrong(17, 'Takeshi swimmed one hundred laps in the pool yesterday.', ['Takeshi', 'swimmed', 'one hundred', 'yesterday']),
  wrong(18, 'When our vacation, we plan to spend three days scuba diving.', ['When', 'our vacation', 'plan', 'scuba diving']),
  wrong(19, 'Mr.Feinauer does not take critical of his work very well.', ['does not', 'critical', 'of', 'very well']),
  wrong(20, 'Yvette and Rinaldo send e-mail messages to other often.', ['Yvette and Rinaldo', 'send', 'to other', 'often']),
  wrong(21, 'Mr. Olsen is telephoning a American Red Cross for help.', ['is telephoning', 'a', 'Red Cross', 'for help']),
  wrong(22, 'I had a enjoyable time at the party last night.', ['had', 'a', 'time', 'last night']),
  wrong(23, 'The doctor him visited the patient\'s parents.', ['The doctor', 'him', 'visited', 'patient\'s']),
  wrong(24, 'Petra intends to starting her own software business in a few years.', ['intends', 'to starting', 'her own', 'in a few years']),
  wrong(25, 'Each day after school, Jerome run five miles.', ['Each day', 'after school', 'run', 'five miles']),
  wrong(26, 'He goes never to the company softball games.', ['goes never', 'to the', 'company', 'games']),
  wrong(27, 'Do you know the student who books were stolen?', ['Do you know', 'student', 'who', 'were stolen']),
  wrong(28, 'Jean-Pierre will spend his vacation either in Singapore nor the Bahamas.', ['will spend', 'either', 'nor', 'the Bahamas']),
  wrong(29, 'I told the salesman that I was not interesting in buying the latest model.', ['told', 'was not', 'interesting', 'latest model']),
  wrong(30, 'Frederick used work for a multinational corporation when he lived in Malaysia.', ['used work', 'for', 'multinational', 'when he lived']),
];

const part3 = [
  q(31, 'The rate of _____ has been fluctuating wildly this week.', ['inflate', 'inflation', 'inflated', 'inflating']),
  q(32, 'The bus _____ arrives late during bad weather.', ['frequent', 'frequency', 'frequently', 'frequented']),
  q(33, 'Do you _____ where the nearest grocery store is?', ['know', 'tell', 'ask', 'wonder']),
  q(34, 'Jerry Seinfeld, the popular American comedian, has his audiences _____ .', ['laugh to', 'laughing', 'to laughing', 'laughed at']),
  q(35, 'The chairperson will _____ members to the subcommitee.', ['appointment', 'appointing', 'appoint', 'appointed']),
  q(36, 'The critics had to admit that the ballet _____ was superb.', ['performance', 'performer', 'performed', 'perform']),
  q(37, 'Peter says he can\'t _____ our invitation to dinner tonight.', ['except', 'accept', 'expect', 'access']),
  q(38, 'We were _____ friends in that strange but magical country.', ['quick', 'fast', 'rapid', 'speedy']),
  q(39, 'The hurricane caused _____ damage to the city.', ['extent', 'extend', 'extensive', 'extensively']),
  q(40, 'Many cultures have special ceremonies to celebrate a person\'s _____ of passage into adulthood.', ['right', 'write', 'rite', 'rote']),
];

const part4 = [
  q(41, 'What is Erik\'s address?', ['33 Maple Drive', '33 Elm Street', '7S Maple Drive', '3 Elm Street'], {
    before: {
      label: 'For Q41-Q42',
      title: 'Directions to Erik\'s house',
      text: 'Leave Interstate 25 at exit 7S. Follow that road (Elm Street) for two miles. After one mile, you will pass a small shopping center on your left. At the next set of traffic light, turn right onto Maple Drive. Erik\'s house is the third house on your left. It\'s number 33, and it\'s white with green trim.',
    },
  }),
  q(42, 'Which is closest to Erik\'s house?', ['The shopping center', 'Interstate 25', 'The traffic light', 'Exit 7S']),
  q(43, 'The main focus of the presentation will be _____ .', ['the monthly sales figures', 'the staff\'s vacation schedule', 'a new employee', 'office supplies'], {
    before: {
      label: 'For Q43-Q44',
      text: 'Date: May 16, 1998\nTo: Megan Fallerman\nFrom: Steven Roberts\nSubject: Staff Meeting\n\nPlease be prepared to give your presentation on the monthly sales figures at our upcoming staff meeting. In addition to the accurate accounting of expenditures for the monthly sales, be ready to discuss possible reasons for fluctuations as well as possible trends in future customer spending. Thank you',
    },
  }),
  q(44, 'Who will give the presentation?', ['Steven Roberts', 'Megan Fallerman', 'Both of them', 'The customers']),
  q(45, 'Which of the following counties is not included in the tour?', ['Devon', 'Dorset', 'Cornwall', 'Essex'], {
    before: {
      label: 'For Q45-Q47',
      title: 'The B&B Tour',
      text: 'Spend ten romantic days enjoying the lush countryside of southern England. The counties of Devon, Dorset, Hampshire, and Essex invite you to enjoy their castles and coastline, their charming bed and breakfast inns, their museums and their catherdrals. Spend lazy days watching the clouds drift by or spend active days hiking the glorious hills. These fields were home to Thomas Hardy, and the ports launched ships that shaped world history. Bed and breakfasts abound, ranging from quiet farmhouses to lofty castles. Our tour begins August 15. Call or fax us today for more information 1-800-222-XXXX.\n\nEnrollment is limited, so please call soon.',
    },
  }),
  q(46, 'How many people can go on this tour?', ['Anyone who calls', 'Only a limited number', 'Ten people', 'Only people from England']),
  q(47, 'What can we infer about this area of southern England?', ['It is a good place to relax and see historic sites', 'It is a modern industrial region', 'It has no places to stay', 'It is only visited in winter']),
  q(48, 'What is the purpose of this announcement?', ['To announce that Ms. Szewczyk won an award', 'To advertise a university program', 'To announce a new television show', 'To report that a newspaper closed'], {
    before: {
      label: 'For Q48-Q50',
      title: 'The B&B Tour',
      text: 'Anna Szewcyzk, perhaps the most popular broadcaster in the news media today, won the 1998 Broadcasting Award. She got her start in journalism as an editor at the Hollsville County Times in Missouri. When the newspaper went out of business, a colleague persuaded her to enter the field of broadcasting. She moved to Oregon to begin a master\'s degree in broadcast journalism at Atlas University. Following graduation, she was able to begin her career as a local newscaster with WPSU-TV in Seattle, Washington, and rapidly advanced to national television. Noted for her quick wit and trenchant commentary, her name has since become synonymous with Good Day, America! Accepting the award at the National Convention of Broadcast Journalism held in Chicago, Ms. Szewcyzk remarked, "I am so honored by this award that I\'m at a total loss for words!" Who would ever have believed it?',
    },
  }),
  q(49, 'The expression "to become synonymous with" means', ['to be closely identified with', 'to be the opposite of', 'to be forgotten by', 'to be replaced by']),
  q(50, 'What was Ms. Szewczyk\'s first job in journalism?', ['Editor at a newspaper', 'Newscaster at WPSU-TV', 'Graduate student at Atlas University', 'Host of Good Day, America!']),
];

export default {
  id: ID,
  title: 'English',
  required: false,
  sections: [
    { title: 'Part I: English Grammar (Select the best answer), Q1-Q15', items: part1 },
    { title: 'Part II: English Grammar (Select the one word or phrase that is incorrect), Q16-Q30', items: part2 },
    { title: 'Part III: English Vocabulary (Select the best answer), Q31-Q40', items: part3 },
    { title: 'Part IV: English Reading Comprehension (Select the best answer), Q41-Q50', items: part4 },
  ],
};
