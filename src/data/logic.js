import q1 from '../assets/logic-q1.jpg';
import q2 from '../assets/logic-q2.jpg';
import q3 from '../assets/logic-q3.jpg';
import q4 from '../assets/logic-q4.jpg';
import q5 from '../assets/logic-q5.jpg';
import q6 from '../assets/logic-q6.jpg';
import q7 from '../assets/logic-q7.jpg';
import salesTable from '../assets/logic-sales-table.jpg';
import importsChart from '../assets/logic-imports-chart.jpg';

const ID = 'lg';
const L4 = ['A', 'B', 'C', 'D'];
const L5 = ['A', 'B', 'C', 'D', 'E'];
const q = (n, text, options, extra = {}) => ({ id: `${ID}-${n}`, n, type: 'single', q: text, options, ...extra });
const multi = (n, text, options, extra = {}) => q(n, text, options, { type: 'multi', ...extra });

const items = [
  q(1, 'Which symbol in the Answer Figure completes the sequence in the Problem Figure ?', L4, { image: q1 }),
  multi(2, 'Which of the Answer Figures belongs in neither group? (There are 2 correct answers)', L5, { image: q2 }),
  multi(3, 'Which of the Answer Figures belongs in neither group? (There are 3 correct answers)', L5, { image: q3 }),
  q(4, 'Which of the Answer Figures fits the missing space in the Question Figure?', L4, { image: q4 }),
  q(5, 'The functions \'M\' and \'S\' transform the inputshapes in a certain way. You need to use the diagram to determine what effecteach of these functions has. Apply them to the input shape in the question toarrive at the correct output.', L4, { image: q5 }),
  q(6, 'Which figure results from the operations shown?', L5, { image: q6 }),
  q(7, 'Which figure results from the operations shown?', L5, { image: q7 }),
  q(8, '139 + 235 = ?', ['364', '374', '384', '474']),
  q(9, '139 - 235 = ?', ['-96', '-104', '96', '-86']),
  q(10, '5 x 16 = ?', ['70', '75', '80', '85']),
  q(11, '45 / 9 = ?', ['4', '5', '6', '9']),
  q(12, '15% of 300 = ?', ['15', '30', '45', '60']),
  q(13, '0.35 / 5 = ?', ['0.007', '0.07', '0.7', '7']),
  q(14, 'Find the next number in the series, 4 8 16 32 .....', ['48', '56', '64', '72']),
  q(15, 'Find the next number in the series, 4 8 12 20 .....', ['28', '30', '32', '36']),
  q(16, 'Find the missing number in the series, 54 49 ..... 39 34', ['42', '43', '44', '45']),
  q(17, 'Find the first number in the series, ..... 19 23 29 31', ['13', '15', '17', '18']),
  q(18, 'Find the next number in the series, 3 6 11 18 .....', ['25', '27', '29', '31']),
  q(19, 'Find the next number in the series, 48 46 42 38 .....', ['30', '32', '34', '36']),
  q(20, 'Find the next number in the series, 4 3 5 9 12 17 .....', ['19', '20', '23', '26']),
  multi(21, 'Find the missing numbers in the series (There are 2 correct answers), 5 6 7 8 10 11 14 ..... .....', ['15', '16', '17', '19', '20', '21']),
  multi(22, 'Find the missing numbers in the series (There are 2 correct answers), 1 ..... 4 7 7 8 10 9 .....', ['5', '6', '11', '12', '13', '14']),
  q(23, 'On a road map with a scale of 1/4 inch per ten miles, the highway from Waukee to Winterset is 13/8 inches long. How many miles long is the highway?', ['45 miles', '50 miles', '55 miles', '65 miles']),
  q(24, 'The price of gasoline has increased by 5% during the past month. If the price per gallon a month ago was $1.20, what is the current price per gallon?', ['$1.23', '$1.25', '$1.26', '$1.30']),
  q(25, 'What is 77.5% of 276?', ['203.9', '213.9', '223.9', '233.9']),
  q(26, 'In which month was the sales value highest?', ['January', 'February', 'March', 'All months were equal'], { before: { image: salesTable } }),
  q(27, 'What is the unit cost of server type ZXC53?', ['$12', '$13', '$15', '$20']),
  q(28, 'How many ZXC43 units could be expected to sell in April?', ['52', '54', '56', '60']),
  q(29, 'Which server had its unit price changed in March?', ['ZXC43', 'ZXC53', 'ZXC63', 'None of them']),
  q(30, 'Which month showed the largest total decrease in imports over the previous month?', ['February', 'March', 'April', 'May'], { before: { image: importsChart } }),
  q(31, 'What percentage of rice was imported in April?', ['approx. 30%', 'approx. 36%', 'approx. 42%', 'approx. 50%']),
  q(32, 'What was the total cost of wheat imports in the 5month period?', ['$25,000', '$26,456', '$27,456', '$28,656']),
];

export default {
  id: ID,
  title: 'Logical & Numerical',
  required: false,
  intro:
    'Directions: Solve each problem, choose the correct answer, and record the answers on a separate sheet of paper. Do not linger over problems that take too much time. Solve as many as you can; then return to the others in the time you have left. There may be more than 1 correct answer in some of the questions. You are not allowed to use a calculator, smart phone or any electronic devices during the test.',
  sections: [{ title: null, items }],
};
