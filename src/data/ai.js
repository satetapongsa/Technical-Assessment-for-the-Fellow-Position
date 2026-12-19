const ID = 'ai';
const scale = (n, q) => ({ id: `${ID}-${n}`, n, type: 'scale', q, scaleLabels: ['น้อยที่สุด / ไม่เลย', 'มากที่สุด / ชำนาญมาก'] });
const text = (n, q) => ({ id: `${ID}-${n}`, n, type: 'text', q });

const part1 = [
  scale(1, 'คุณมีประสบการณ์ใช้งาน ChatGPT แม้ว่าไม่ได้เกี่ยวข้องกับเรื่องงานหรือไม่'),
  scale(2, 'คุณเคยใช้ ChatGPT ตัดสินใจแทนในการทำงานหรือไม่'),
  scale(3, 'คุณเข้าใจความหมาย และแยกความแตกต่างของ AI แต่ละประเภทออกหรือไม่ เช่น Deep learning, Machine Learning, Large Language Models (LLMs), Generative AI, Discriminative AI'),
  scale(4, 'คุณรู้และเข้าใจการเขียนชุดคำสั่ง (Prompt) ที่ถูกต้องในการใช้งาน ChatGPT เพื่อให้ได้คำตอบที่มีประสิทธิภาพ เช่น แม้ว่าไม่ใส่ข้อมูล sensitive คุณก็ได้คำตอบจาก ChatGPT ที่สามารถใช้งานได้ หรือ คุณรู้จักวิธีการเขียนชุดคำสั่ง (Prompt) แบบ Role play เป็นต้น'),
  scale(5, 'ในฐานะผู้ใช้งาน (User) คุณสามารถเลือกใช้ AI เป็นเครื่องทุ่นแรงในงาน (Task) ได้ถูกต้อง และรู้ว่างาน (Task) แบบไหนไม่เหมาะกับการใช้ AI เป็นเครื่องทุ่นแรง'),
  scale(6, 'คุณรู้จักและเคยใช้งาน AI ที่นอกเหนือจาก ChatGPT ในการทำงานหรือไม่'),
  scale(7, 'คุณสามารถเขียน Coding (Programming Language) ได้หรือไม่'),
  scale(8, 'คุณสามารถนำ AI มา Integrete เป็น 1 ใน Fucntion/Feature ของ Product ที่คุณส่งมอบด้วยวิธีการเรียก API เพื่อใช้งาน LLM หรือ Generative AI model อื่นๆ ได้หรือไม่ (Product ในที่นี้คือ Project ด้าน Software, AI, Data, Infra, etc.)'),
  scale(9, 'คุณสามารถนำ AI มา Integrete เป็น 1 ใน Fucntion/Feature ของ Product ที่คุณส่งมอบด้วยวิธีการ implement ขึ้นมาจาก Opensource AI Models ได้หรือไม่ (Product ในที่นี้คือ Project ด้าน Software, AI, Data, Infra, etc.)'),
  scale(10, 'ในฐานะนักพัฒนา (Implementor) คุณทราบดีว่าข้อจำกัดของงานหรือ Product ประเภทใดที่ควรใช้หรือไม่ควรใช้ AI ในการต่อยอด ทั้งยังสามารถเลือก AI ให้เหมาะสมกับประเภทงานที่ควรใช้ (Product ในที่นี้คือ Project ด้าน Software, AI, Data, Infra, etc.)'),
  scale(11, 'คุณสามารถใช้งาน Tensorflow, Scikit-learn, PyTorch, Keras ในการจำแนกข้อมูล จัดการข้อมูล หรือ Train AI Model ได้หรือไม่'),
  scale(12, 'คุณสามารถสร้างโปรแกรมที่แยกหมากับแมวออกจากกันได้ (แยกสิ่ง2สิ่งที่คล้ายคลึงกัน) ได้หรือไม่ (Inference Model : การนำ Model ที่เสร็จแล้วมาใช้งาน โดยที่ไม่ต้องเข้าใจว่า โครงสร้างภายใน Model อย่างลึกซึ้ง)'),
  scale(13, 'คุณสามารถทำ fine tuning ดัดแปลงแก้ไข model สำเร็จรูปเพื่อให้เหมาะกับงานที่ต้องการมากขึ้น ได้หรือไม่'),
  scale(14, 'คุณเคยได้รับการตีพิมพ์เอกสารทางวิชาการจากการสร้างหรือออกแบบ AI Algorithm หรือ AI Model ใดๆ ก็ตาม'),
  scale(15, 'คุณสามารถออกแบบ สถาปัตยกรรม Deep Learning Model หรือ LLM เฉพาะทาง เพื่อให้ได้ Model Performance ในระดับชั้นนำ'),
];

const part2 = [
  text(16, 'โดยปกติแล้วคุณใช้ Chat GPT ในชีวิตประจำวันหรือไม่ ใช้ทำอะไรบ้าง แล้วมันทำให้ชีวิตท่านสะดวกขึ้นอย่างไรบ้าง'),
  text(17, 'จงอธิบายประโยชน์และข้อจำกัดของ Chat GPT ที่ท่านพอรู้จักมาอย่างละ 3 ข้อพร้อมอธิบาย'),
  text(18, 'ท่านคิดว่าจะนำ AI มาประยุกต์ใช้ในงานตำแหน่งที่ท่านสมัคร ของท่านอย่างไรเกิดประสิทธิภาพ และประเมินข้อดีข้อเสียจากการนำมาใช้ พร้อมยกตัวอย่างเหตุการณ์การใช้งาน'),
  text(19, 'รู้จักเครื่องมือ AI อะไรบ้างจงยกตัวอย่างและอธิบายคร่าว ๆ ว่าแต่ละตัวมีประโยชน์อย่างไร'),
  text(20, 'ในความเข้าใจของท่าน Machine Learning(ML) และ Deep Learning แตกต่างกันอย่างไรจงอธิบาย'),
];

export default {
  id: ID,
  title: 'AI Self-Efficacy',
  required: false,
  sections: [
    { title: 'Part I: AI Self-Efficacy, Q1-Q15', items: part1 },
    { title: 'Part II: AI General Test, Q16-Q20', items: part2 },
  ],
};
