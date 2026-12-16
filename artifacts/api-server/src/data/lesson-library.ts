export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface LibraryLesson {
  id: string;
  title: string;
  summary: string;
  body: string[];
  durationMin: number;
  category: string;
  rewardCents: number;
  iconName: string;
  ageGroup: "12-14" | "14-16" | "16-18";
  quiz: QuizQuestion[];
}

export const LESSON_LIBRARY: LibraryLesson[] = [

  // ==========================================================
  // AGE GROUP: 12–14
  // ==========================================================

  // --- Needs vs Wants (10) ---
  {
    id: "lib-nw-1214-01",
    title: "Needs vs Wants: The Basics",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Learning the difference between needs and wants is the first step toward spending money wisely.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "dollar-sign",
    body: [
      "A need is something you must have to live safely and healthily — things like food, clothing, shelter, and medical care. A want is something you would enjoy having but could live without. Understanding this difference is the foundation of every good money decision.",
      "It can feel difficult to separate needs from wants because we sometimes want things so strongly that they feel necessary. A new pair of sneakers might feel urgent, but if your current pair still fits and protects your feet, new sneakers are a want, not a need.",
      "Practicing this distinction every time you consider a purchase will help you make smarter choices. Before spending, ask yourself: 'Would I be in serious trouble without this?' If the answer is no, it is a want — and that is perfectly fine, as long as needs are covered first.",
    ],
    quiz: [
      {
        question: "Which of the following is a need?",
        options: ["A new video game controller", "Groceries for the week", "A streaming music subscription"],
        correctIndex: 1,
      },
      {
        question: "Why is it important to cover needs before wants?",
        options: [
          "Needs are more fun to buy",
          "Needs are required for health and safety",
          "Needs are always cheaper than wants",
        ],
        correctIndex: 1,
      },
      {
        question: "If your current backpack works fine but you want a new one, the new backpack is a:",
        options: ["Need", "Want", "Emergency"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-02",
    title: "When a Want Feels Like a Need",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Strong feelings can make a want feel urgent, but understanding that feeling helps you stay in control.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "heart",
    body: [
      "Have you ever felt like you absolutely had to have something — new headphones, a limited-edition item, or the latest phone case — only to forget about it a week later? That feeling of urgency is natural, but it is not the same as something being a true need.",
      "Marketing and advertising are designed to create that sense of urgency. Companies use phrases like 'limited time offer' or 'everyone has one' to make you feel that buying is urgent. Recognizing these tactics gives you power over your own decisions.",
      "The next time a want feels like a need, write it down and wait 24 hours before buying. Most of the time, the urgency fades. If you still want it after a day — and you can afford it — then it is a reasonable choice.",
    ],
    quiz: [
      {
        question: "What is a common reason a want can feel like a need?",
        options: [
          "Because it is essential for survival",
          "Because advertising creates a sense of urgency",
          "Because it is always on sale",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a good strategy when a want feels very urgent?",
        options: [
          "Buy it immediately before it sells out",
          "Wait 24 hours and see if the feeling fades",
          "Ask a friend to buy it for you",
        ],
        correctIndex: 1,
      },
      {
        question: "Phrases like 'limited time offer' are designed to make you feel:",
        options: ["Calm and thoughtful", "Urgent and pressured", "Confused about pricing"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-03",
    title: "The Roblox Question: Is It Worth It?",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Spending money on in-game purchases is a real financial decision that deserves real thought.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "star",
    body: [
      "Games like Roblox offer in-game currency — Robux — that lets you buy accessories, avatar items, and special abilities. These purchases feel small on their own, but they add up quickly. Spending a few dollars here and there can easily become twenty or thirty dollars in a month without noticing.",
      "Before buying Robux or any in-game currency, ask yourself three questions: Do I actually need this item to enjoy the game? Will this purchase make the experience meaningfully better? Would I rather save this money for something outside the game? Taking a moment to answer these questions honestly prevents regret.",
      "There is nothing wrong with spending money on games you enjoy — that is a want, and wants are a normal part of life. The goal is to choose those purchases intentionally rather than impulsively, so your money always reflects what matters most to you.",
    ],
    quiz: [
      {
        question: "Why can small in-game purchases become a problem?",
        options: [
          "Because games are never worth paying for",
          "Because many small purchases add up to large totals",
          "Because in-game items last forever",
        ],
        correctIndex: 1,
      },
      {
        question: "Which question should you ask before buying in-game currency?",
        options: [
          "How fast can I spend it?",
          "Would I rather save this for something else?",
          "Did my friend already buy this item?",
        ],
        correctIndex: 1,
      },
      {
        question: "Spending money on games is:",
        options: [
          "Always a bad idea",
          "Fine when done intentionally and within a budget",
          "Only okay if parents never find out",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-04",
    title: "Collecting Smart: Trading Cards and Budgets",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Collecting Pokémon cards and sports cards can be a great hobby when you set a spending limit.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "layers",
    body: [
      "Collecting trading cards — whether Pokémon, basketball, football, or other sports cards — is an exciting hobby enjoyed by millions of young people. Some cards are rare and valuable, which makes opening a pack feel like finding treasure. However, the desire to find that rare card can lead to spending far more than planned.",
      "The key to collecting without financial stress is setting a monthly budget for the hobby before you start. Decide in advance how much money you are willing to spend on cards each month, and stick to that number no matter how tempting the next pack looks. This way the hobby stays fun instead of becoming stressful.",
      "You can also stretch your hobby budget by trading with friends instead of always buying new packs, or by researching which packs have the best odds before purchasing. Smart collectors treat card buying like any other spending decision — with a plan.",
    ],
    quiz: [
      {
        question: "What is the best way to keep collecting from becoming too expensive?",
        options: [
          "Buy as many packs as possible during sales",
          "Set a monthly budget for the hobby before you start",
          "Only collect cards that are guaranteed to increase in value",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you stretch your card-collecting budget?",
        options: [
          "Trade with friends instead of always buying new packs",
          "Never buy packs and only trade",
          "Sell your favorite cards to fund more packs",
        ],
        correctIndex: 0,
      },
      {
        question: "Why can the excitement of finding a rare card lead to overspending?",
        options: [
          "Rare cards always go up in value",
          "The desire for a rare card can make you keep buying pack after pack",
          "Rare cards are usually in the first pack you open",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-05",
    title: "Why Needs Always Come First",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Covering your needs before spending on wants keeps you financially safe and stress-free.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shield",
    body: [
      "Imagine spending all your birthday money on a new game, and then realizing you need new shoes for a school requirement. Now you are in a difficult situation that could have been avoided. This is why financial experts always say to cover your needs before your wants — it protects you from stressful surprises.",
      "When you receive money — whether as a gift, allowance, or payment for a job — take a moment to think about any upcoming needs before spending on wants. Do you need school supplies soon? Is there a class trip with a fee? Taking care of those items first gives you peace of mind.",
      "Once your needs are handled, spending on wants becomes genuinely enjoyable because there is no guilt or worry attached. The discipline of putting needs first is not about restricting fun — it is about making sure your fun does not come at a cost.",
    ],
    quiz: [
      {
        question: "What could happen if you spend all your money on wants before covering needs?",
        options: [
          "Nothing, wants are just as important",
          "You may find yourself without money for something important",
          "Your wants will automatically become cheaper",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you think about upcoming needs?",
        options: [
          "After you have finished spending on wants",
          "Before spending any money you receive",
          "Only when a parent reminds you",
        ],
        correctIndex: 1,
      },
      {
        question: "Putting needs first makes spending on wants:",
        options: [
          "Impossible",
          "Less enjoyable",
          "More enjoyable because there is no guilt",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-nw-1214-06",
    title: "The 24-Hour Rule for Big Purchases",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Waiting one day before buying something you want gives you time to make a clearer decision.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "clock",
    body: [
      "The 24-hour rule is simple: when you feel the urge to buy something that is not a need, wait one full day before purchasing it. During that time, sleep on the idea, think about whether it fits your budget, and consider if there is something you would rather spend that money on.",
      "This rule is especially useful when shopping online, where a single click can complete a purchase before your brain has time to catch up with your impulse. Many people add items to their cart and then come back the next day — often deciding they do not want the item as much as they thought.",
      "The 24-hour rule costs you nothing and can save you from many regretted purchases. It is one of the simplest habits you can build to become a smarter, more intentional spender throughout your life.",
    ],
    quiz: [
      {
        question: "What is the 24-hour rule?",
        options: [
          "Only shop for 24 hours each month",
          "Wait one full day before buying a non-essential item",
          "Return any item within 24 hours of buying it",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is the 24-hour rule especially useful for online shopping?",
        options: [
          "Online stores close after 24 hours",
          "Online purchases can happen with a single impulsive click",
          "Online prices drop after 24 hours",
        ],
        correctIndex: 1,
      },
      {
        question: "After applying the 24-hour rule, many people find they:",
        options: [
          "Want the item even more",
          "Can afford the item more easily",
          "No longer want the item as strongly",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-nw-1214-07",
    title: "Ranking Your Want List",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Writing down and ranking your wants helps you spend money on the things that truly matter to you.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "target",
    body: [
      "Most people want more things than they can afford at any given time — and that is completely normal. The problem arises when money is spent on lower-priority wants while higher-priority ones never get funded. Creating a ranked want list solves this problem.",
      "Write down everything you want to buy and then rank the items from most important to least important. When you have money to spend on a want, start at the top of the list. This way, your money always flows toward the things that matter most to you rather than whatever catches your eye in the moment.",
      "Your list will change over time as you complete purchases and discover new wants — that is normal. The act of writing and ranking builds self-awareness about what you truly value versus what is just a passing interest.",
    ],
    quiz: [
      {
        question: "What is the main benefit of a ranked want list?",
        options: [
          "It makes you want fewer things",
          "It ensures money goes to the most important wants first",
          "It tells you exactly how much everything costs",
        ],
        correctIndex: 1,
      },
      {
        question: "Where should your money go first when you have it to spend on wants?",
        options: [
          "The newest item on your list",
          "The cheapest item on your list",
          "The highest-ranked item on your list",
        ],
        correctIndex: 2,
      },
      {
        question: "What happens to a want list over time?",
        options: [
          "It stays exactly the same",
          "It changes as you buy things and discover new interests",
          "It becomes shorter every month",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-08",
    title: "Needs Change as You Grow",
    ageGroup: "12-14",
    category: "Basics",
    summary: "What counts as a need shifts as you get older and take on more responsibilities.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "trending-up",
    body: [
      "When you were younger, almost all of your needs — food, shelter, clothing, school supplies — were handled by your parents or guardians. As you get older, you gradually take on more responsibility for meeting your own needs, and understanding this shift helps you plan better.",
      "In your early teens, you might begin purchasing your own snacks, transportation, or activity fees. By the time you are in high school, you may be responsible for clothing, personal care items, and social costs. Each new responsibility requires you to think carefully about how to budget for it.",
      "Recognizing which needs are becoming your responsibility — rather than waiting until a crisis to realize they cost money — puts you in a much stronger financial position. Thinking ahead about your changing needs is a sign of growing financial maturity.",
    ],
    quiz: [
      {
        question: "As you get older, what generally happens to your financial responsibilities?",
        options: [
          "They decrease because you earn more money",
          "They increase as you take care of more of your own needs",
          "They stay the same as when you were a child",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is it useful to think ahead about needs that may become your responsibility?",
        options: [
          "So you can avoid paying for them",
          "So you are prepared and not caught off guard financially",
          "So your parents will pay for them longer",
        ],
        correctIndex: 1,
      },
      {
        question: "Which of these is an example of a need that teenagers often start paying for themselves?",
        options: ["A new gaming system", "Transportation or activity fees", "A luxury item"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-09",
    title: "Family Needs vs Your Wants",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Understanding how family finances work helps you appreciate what is provided and make thoughtful requests.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "home",
    body: [
      "Your family budget covers a wide range of essential needs — housing, utilities, groceries, medical expenses, transportation, and more. These costs must be paid every month regardless of anything else. When you understand how much these things cost, you start to appreciate what your family provides.",
      "This does not mean your wants are unimportant. It means that when you ask for something expensive, it is helpful to consider the timing and context. A parent who just paid several large bills may genuinely not have room in the budget for an additional want right now — and that is a financial reality, not a rejection.",
      "You can contribute positively by being specific about what you want, explaining why it matters to you, and showing patience when timing is not right. Families that talk openly about money — including its limits — tend to make better decisions together.",
    ],
    quiz: [
      {
        question: "What are examples of family needs that are paid every month?",
        options: [
          "Video games and toys",
          "Housing, groceries, and utilities",
          "Vacation trips and entertainment",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you consider when asking for something expensive?",
        options: [
          "Whether your friends have the same thing",
          "The timing and the family's current financial situation",
          "How quickly you can convince your parent to say yes",
        ],
        correctIndex: 1,
      },
      {
        question: "How can talking openly about money help a family?",
        options: [
          "It guarantees everyone gets what they want",
          "It helps the family make better financial decisions together",
          "It eliminates all needs so more money goes to wants",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-nw-1214-10",
    title: "The Power of Saying Not Yet",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Delaying a want — rather than giving up on it — is a mature and effective money strategy.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "check-circle",
    body: [
      "'Not yet' is one of the most powerful phrases in personal finance. It does not mean 'never' — it means you are choosing to wait until the time and budget are right. Many adults struggle with this concept their entire lives, so building this skill now gives you a major advantage.",
      "When you say 'not yet' to a want, you are not losing anything. You are simply scheduling it for later while making sure more important things come first. In the meantime, the anticipation of looking forward to something can actually make enjoying it more satisfying when you do get it.",
      "Practice saying 'not yet' the next time you feel the urge to buy something immediately. Put it on your want list, set a savings target, and work toward it intentionally. This transforms impulsive spending into purposeful spending — and that is a skill that pays off for the rest of your life.",
    ],
    quiz: [
      {
        question: "What does 'not yet' mean in terms of personal finance?",
        options: [
          "You will never buy the item",
          "You are waiting until the time and budget are right",
          "You cannot afford anything you want",
        ],
        correctIndex: 1,
      },
      {
        question: "How can waiting for a want actually improve the experience?",
        options: [
          "It usually makes the item cheaper",
          "The anticipation can make enjoying it more satisfying",
          "Waiting always changes your mind about wanting it",
        ],
        correctIndex: 1,
      },
      {
        question: "What transforms impulsive spending into purposeful spending?",
        options: [
          "Spending money as soon as you get it",
          "Setting a savings target and working toward a want intentionally",
          "Asking a parent to buy things for you",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Saving for Goals (10) ---
  {
    id: "lib-sg-1214-01",
    title: "Why Saving Money Matters",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Saving gives you financial security, the ability to reach goals, and freedom to handle the unexpected.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "save",
    body: [
      "Saving money means setting aside a portion of what you earn or receive instead of spending it all right away. This simple habit creates a financial cushion that lets you handle unexpected expenses without stress and work toward things that genuinely matter to you.",
      "Without savings, even a small surprise expense — a broken item that needs replacing, a sudden activity fee — can feel like a crisis. With even a modest amount saved, those surprises become minor inconveniences rather than major problems.",
      "Saving also makes your goals achievable. Instead of wishing for things you cannot afford today, saving transforms those wishes into concrete plans with timelines. Every dollar you save is a step toward something you have decided matters to you.",
    ],
    quiz: [
      {
        question: "What does saving money give you the ability to handle?",
        options: [
          "Only large planned expenses",
          "Unexpected expenses without stress",
          "All expenses without working",
        ],
        correctIndex: 1,
      },
      {
        question: "How does saving transform wishes into goals?",
        options: [
          "By making things you cannot afford disappear",
          "By creating concrete plans with timelines to reach them",
          "By convincing others to pay for your goals",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a financial cushion?",
        options: [
          "Money you keep in a physical pillow",
          "Saved money that helps you handle surprises without crisis",
          "A loan from a bank",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sg-1214-02",
    title: "Setting Your First Savings Goal",
    ageGroup: "12-14",
    category: "Habits",
    summary: "A clear savings goal with a specific amount and timeline makes it much easier to actually save.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "target",
    body: [
      "A savings goal without specifics is just a wish. To turn it into a real plan, you need three things: what you are saving for, how much it costs, and when you want to have the money. These three details transform a vague idea into an achievable target.",
      "For example, instead of 'I want to save for new headphones,' a real goal looks like: 'I want to save $80 for wireless headphones by the end of next month.' With this goal, you can calculate exactly how much you need to set aside each week to make it happen.",
      "Write your goal down and keep it somewhere visible. Research shows that written goals are significantly more likely to be achieved than goals kept only in your head. Your goal is your commitment to your future self.",
    ],
    quiz: [
      {
        question: "What three things make a savings goal specific and achievable?",
        options: [
          "What you want, who will help you save, and why you want it",
          "What you want, how much it costs, and when you want it",
          "What you want, where to buy it, and how to find a discount",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does writing down your goal help you achieve it?",
        options: [
          "Written goals are automatically funded by banks",
          "Written goals are significantly more likely to be achieved",
          "Writing keeps others from knowing what you want",
        ],
        correctIndex: 1,
      },
      {
        question: "With a specific savings goal, you can calculate:",
        options: [
          "Exactly how much to set aside each week",
          "Whether others should help you save",
          "The best store to buy the item",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "lib-sg-1214-03",
    title: "Saving for a Gaming Controller",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Using a real-world goal like saving for a controller teaches you the full savings process step by step.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "star",
    body: [
      "Let's say you want a new gaming controller that costs $65. You have $15 saved already, so you need $50 more. You receive $10 in allowance each week. Dividing $50 by $10 means you can reach your goal in just five weeks — if you set all of it aside.",
      "In the real world, you might not want to save every single dollar, and that is okay. You could save $7 per week and spend $3, which means reaching your goal in about seven weeks. The key is deciding your savings rate before you receive the money so you do not spend it before setting it aside.",
      "Tracking your progress makes the process more motivating. Create a simple chart showing your target amount and color in each segment as you save. Watching the chart fill up makes the goal feel real and keeps you focused on the finish line.",
    ],
    quiz: [
      {
        question: "If a controller costs $65 and you have $15, how much more do you need?",
        options: ["$40", "$50", "$65"],
        correctIndex: 1,
      },
      {
        question: "When should you decide how much of your allowance to save each week?",
        options: [
          "After you have spent the rest",
          "Before you receive the money",
          "At the end of the month",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes tracking your savings progress motivating?",
        options: [
          "It speeds up the process automatically",
          "It makes the goal feel real and keeps you focused",
          "It earns you extra interest",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sg-1214-04",
    title: "The Jar Method for Saving",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Dividing your money into labeled jars or envelopes for different purposes makes saving visual and simple.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "package",
    body: [
      "The jar method is one of the simplest ways to manage money — and it works at any age. You divide your money into separate jars (or envelopes) labeled with different purposes: Saving, Spending, and Giving are the three most common categories. Each time you receive money, you split it between the jars according to a percentage you decide in advance.",
      "A common starting split is 50% saving, 40% spending, and 10% giving — but you can adjust these percentages to fit your goals. The physical act of dividing the money makes it feel real in a way that a mental note does not. You can literally see your savings growing.",
      "The spending jar is for everyday wants, so you never feel deprived. The giving jar lets you help others without it competing with your savings. And the saving jar quietly grows toward your goal. This system works because it takes decision-making out of the equation — the rules are set in advance.",
    ],
    quiz: [
      {
        question: "What are the three most common jar categories?",
        options: [
          "Saving, Investing, and Spending",
          "Saving, Spending, and Giving",
          "Needs, Wants, and Emergencies",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does physically dividing money work better than a mental plan?",
        options: [
          "It earns you interest from the bank",
          "You can visually see each category growing",
          "It requires no math",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the spending jar used for?",
        options: [
          "Emergency expenses only",
          "Long-term savings goals",
          "Everyday wants so you never feel deprived",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-sg-1214-05",
    title: "Small Amounts Really Do Add Up",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Consistent small savings, even just a few dollars at a time, grow into meaningful amounts over time.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "trending-up",
    body: [
      "It can be discouraging to save only a small amount at a time. When you put $3 in your savings jar, it might seem like it will take forever to reach a big goal. But small, consistent amounts add up faster than most people expect when you stay consistent.",
      "If you save $3 every day, you will have over $1,000 saved in a year. If you save $10 per week, you will have $520 in a year — enough for a quality piece of technology, sports equipment, or a significant contribution toward something larger. Consistency is the ingredient that turns small into meaningful.",
      "The habit itself is more important than the amount when you are starting out. Building the discipline to save something regularly — even when the amount feels insignificant — trains your brain to treat saving as non-negotiable. That habit, carried forward over years, creates real financial security.",
    ],
    quiz: [
      {
        question: "If you save $10 per week, how much will you have in a year?",
        options: ["$120", "$260", "$520"],
        correctIndex: 2,
      },
      {
        question: "What is the most important ingredient that makes small savings grow into large amounts?",
        options: ["Saving large amounts at once", "Consistency over time", "Having a bank account"],
        correctIndex: 1,
      },
      {
        question: "Why is building the savings habit more important than the amount when starting out?",
        options: [
          "Because small amounts are never enough to matter",
          "Because the discipline of saving regularly builds a lifelong skill",
          "Because banks only pay interest on large amounts",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sg-1214-06",
    title: "Short-Term vs Long-Term Goals",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Having both short-term and long-term savings goals keeps you motivated and financially organized.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "compass",
    body: [
      "A short-term goal is something you can save for within a few weeks or months — a book, a game, a birthday gift for a friend. A long-term goal takes many months or even years — a laptop, a trip, or a significant purchase. Both types of goals matter, and having both running at the same time is perfectly normal.",
      "Short-term goals give you quick wins that keep motivation high. When you reach a short-term goal, it reminds you that saving works and encourages you to keep going on longer goals. Long-term goals teach patience, discipline, and the satisfaction of working toward something significant.",
      "A simple approach is to maintain two savings streams: one for short-term goals and one for long-term. Each time you receive money, contribute a small amount to each. You will always have something to look forward to soon, and something bigger building in the background.",
    ],
    quiz: [
      {
        question: "What is an example of a short-term savings goal?",
        options: [
          "Saving for a laptop over 18 months",
          "Saving for a book you want within the next few weeks",
          "Contributing to a college fund",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are short-term goals important when you also have long-term goals?",
        options: [
          "They are more important than long-term goals",
          "They provide quick wins that keep motivation high",
          "They eliminate the need for long-term planning",
        ],
        correctIndex: 1,
      },
      {
        question: "What does maintaining two savings streams — one short-term, one long-term — accomplish?",
        options: [
          "It doubles the interest you earn",
          "You always have something to look forward to soon and something bigger building",
          "It makes budgeting more complicated",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sg-1214-07",
    title: "Tracking Your Savings Progress",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Regularly checking and recording your savings progress makes goals feel real and keeps you on track.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "bar-chart-2",
    body: [
      "Tracking your savings is not just about knowing how much money you have — it is a motivational tool. When you can see your balance growing toward a specific target, your brain gets a small reward each time the number goes up. That positive feeling reinforces the habit of saving.",
      "You can track progress in many ways: a notebook, a simple spreadsheet, a visual chart on paper, or a notes app on your phone. Whatever method you choose, update it every time you add to your savings. The habit of recording is as important as the saving itself.",
      "Tracking also helps you spot problems early. If your savings balance has not grown in several weeks, checking your tracker will show you this clearly — motivating you to recommit to your goal rather than drifting away from it without realizing it.",
    ],
    quiz: [
      {
        question: "Why does watching your savings balance grow motivate you?",
        options: [
          "It automatically earns you more money",
          "Your brain gets a positive reward each time the number goes up",
          "It tells you exactly when to stop saving",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a simple way to track savings progress?",
        options: [
          "Memorize the amount without writing it down",
          "A notebook, chart, or notes app updated regularly",
          "Ask your bank to track it for you",
        ],
        correctIndex: 1,
      },
      {
        question: "How does tracking help you spot problems with your savings?",
        options: [
          "It automatically moves money from spending to savings",
          "It shows you if your balance has not grown over time",
          "It prevents you from spending on wants",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sg-1214-08",
    title: "Staying Motivated When Saving Gets Hard",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Saving becomes difficult when temptation is high, but practical strategies help you stay on course.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "award",
    body: [
      "There will be moments when saving feels boring or when temptations compete loudly with your goal. A friend wants to go out and you have money, but you know it should go toward your savings target. These moments are normal, and having a strategy ready before they happen makes all the difference.",
      "One effective strategy is to remind yourself of the specific thing you are saving for. Look at a photo of it, read the goal you wrote down, or visualize how it will feel to reach it. Reconnecting with the 'why' behind your goal makes short-term temptations easier to decline.",
      "Another strategy is to plan for small rewards along the way. Instead of waiting until the very end to celebrate, treat yourself to something small and free — or within your spending budget — when you hit milestones like the halfway point. Celebrating progress keeps the journey enjoyable.",
    ],
    quiz: [
      {
        question: "What is one effective strategy for staying motivated to save?",
        options: [
          "Giving up on the goal when it gets difficult",
          "Reminding yourself of the specific thing you are saving for",
          "Spending a little from savings to reward yourself anytime",
        ],
        correctIndex: 1,
      },
      {
        question: "How can celebrating milestones help your saving journey?",
        options: [
          "It speeds up how fast you reach the final goal",
          "It keeps the journey enjoyable and motivating",
          "It increases the amount of interest you earn",
        ],
        correctIndex: 1,
      },
      {
        question: "Why do savings temptations feel especially strong in social situations?",
        options: [
          "Because social activities never cost money",
          "Because other people's spending influences your desire to spend",
          "Because saving is only important when you are alone",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sg-1214-09",
    title: "What to Do When You Reach Your Goal",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Reaching a savings goal is worth celebrating — and it is also the perfect time to set the next one.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "check-circle",
    body: [
      "Reaching a savings goal feels great — and it should. You set a target, showed discipline over time, and made it happen. Take a moment to genuinely acknowledge that accomplishment. This positive reinforcement strengthens the habit and makes you more likely to set and reach future goals.",
      "Before spending all of what you saved, make sure the purchase still makes sense. Sometimes by the time you have saved up for something, you realize you want something else more, or that the item has dropped in price, or that a better option is now available. Checking in with your current self is always worth the extra few minutes.",
      "After celebrating, set your next goal right away. The momentum from completing one goal is the best time to start the next. People who chain savings goals — finishing one and immediately starting another — build the strongest long-term savings habits.",
    ],
    quiz: [
      {
        question: "Why is it important to acknowledge reaching a savings goal?",
        options: [
          "It earns you a bonus from your bank",
          "It strengthens the habit and motivates future goals",
          "It proves you no longer need to save",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you check before spending your saved money?",
        options: [
          "Whether your friends approve of the purchase",
          "Whether the purchase still makes sense now",
          "Whether the store has a sale",
        ],
        correctIndex: 1,
      },
      {
        question: "When is the best time to set your next savings goal?",
        options: [
          "Several months after completing the previous one",
          "Only when you run out of things to spend money on",
          "Right after celebrating the completion of your current goal",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-sg-1214-10",
    title: "Making Saving a Daily Habit",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Saving works best when it becomes automatic — something you do without thinking twice about it.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "clock",
    body: [
      "The best savers do not wrestle with the decision to save every single time they receive money. Saving has become so ingrained in their routine that it happens automatically. Building this habit now — while you are young and the amounts are manageable — creates a foundation that serves you for life.",
      "One way to make saving automatic is to decide on a fixed percentage or amount you will always save, no matter what. Every time money comes in — allowance, birthday gifts, payment for a job — that portion goes directly to savings before anything else is considered. This approach is called 'paying yourself first.'",
      "Over days, weeks, and months, this habit becomes as natural as brushing your teeth. You will stop noticing the money going to savings because it was never part of your spending budget to begin with. That mental shift — treating savings as non-optional — is the foundation of financial stability.",
    ],
    quiz: [
      {
        question: "What does 'paying yourself first' mean?",
        options: [
          "Spending your most important wants before anything else",
          "Setting aside a portion for savings before spending anything",
          "Paying back any money you borrowed",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does building a savings habit while young give you an advantage?",
        options: [
          "Young people earn more money than adults",
          "The habit becomes part of your routine before spending patterns are fully set",
          "Banks charge lower fees for young account holders",
        ],
        correctIndex: 1,
      },
      {
        question: "How does treating savings as non-optional change your financial behavior?",
        options: [
          "It makes you unable to spend on anything",
          "You stop seeing that money as available for spending",
          "It requires having a very large income",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Smart Spending (10) ---
  {
    id: "lib-ss-1214-01",
    title: "Think Before You Buy",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Pausing to ask a few simple questions before every purchase can prevent regret and wasted money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shopping-bag",
    body: [
      "Smart spending is not about spending as little as possible — it is about making sure every dollar you spend is money you are genuinely happy to part with. The single most effective tool for this is a brief pause before every purchase to ask yourself a few key questions.",
      "The questions to ask are: Do I really want this, or am I buying it out of boredom or habit? Can I afford it without disrupting my savings or covering my needs? Would I rather have this money for something else? These questions take about ten seconds and can save you from many purchases you would later regret.",
      "This habit is especially useful when shopping online, where the process of clicking 'buy' is so smooth and fast that it bypasses careful thought. Slowing down intentionally — even by just a few seconds — re-engages the thoughtful part of your brain and improves almost every spending decision.",
    ],
    quiz: [
      {
        question: "What is the goal of smart spending?",
        options: [
          "Spending as little money as possible",
          "Making sure every dollar spent is one you are genuinely happy to part with",
          "Buying only necessities and nothing else",
        ],
        correctIndex: 1,
      },
      {
        question: "Which question is useful to ask before a purchase?",
        options: [
          "Does my friend have this already?",
          "Would I rather have this money for something else?",
          "Is this item popular on social media?",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is the pause strategy especially important for online shopping?",
        options: [
          "Online items cost more than in-store items",
          "The process of clicking 'buy' online is fast and can bypass careful thought",
          "Online stores track your browsing to charge you more",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-02",
    title: "Comparing Prices Before You Buy",
    ageGroup: "12-14",
    category: "Habits",
    summary: "The same item is often sold at different prices in different places, and comparing them can save real money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "percent",
    body: [
      "Before buying anything, it is worth taking a moment to check whether the price you are seeing is the best available. The same item — a pair of headphones, a sports jersey, a book — can vary significantly in price depending on where you buy it. Checking two or three options takes only a few minutes and can save you a meaningful amount of money.",
      "For in-person shopping, this might mean checking prices at two different stores before making a final decision. For online shopping, it is even easier — you can open multiple tabs and compare prices from several retailers at once. Some browser extensions do this comparison automatically.",
      "Even a savings of a few dollars on a purchase frees up money for other things. Over many purchases in a year, this habit can save you a surprising total. Smart shoppers make price comparison a standard step, not an optional one.",
    ],
    quiz: [
      {
        question: "Why can the same item have different prices in different places?",
        options: [
          "Stores are required to charge the same price by law",
          "Different stores have different costs and pricing strategies",
          "Price differences only apply to luxury items",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you compare prices easily when shopping online?",
        options: [
          "Buy from the first site you see to save time",
          "Open multiple tabs and compare prices from different retailers",
          "Always buy from the most popular website",
        ],
        correctIndex: 1,
      },
      {
        question: "What does saving a few dollars on many purchases throughout the year add up to?",
        options: [
          "A small and insignificant amount",
          "A surprising total that can fund other goals",
          "Enough to open a savings account",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-03",
    title: "Buying Used vs Buying New",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Used items often provide nearly the same value as new ones at a significantly lower price.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "layers",
    body: [
      "Many people default to buying new without ever considering whether a used version would serve them just as well. Books, sports equipment, musical instruments, games, and many electronics can all be purchased used in excellent condition — often for half the price or less of a new item.",
      "Used items can be found through thrift stores, school buy/sell boards, apps like Facebook Marketplace, and family hand-me-downs. Before buying something new, it is worth spending a few minutes checking whether a quality used version is available. You might be surprised at how often it is.",
      "Buying used is also good for the environment — it extends the useful life of a product that already exists rather than requiring a new one to be manufactured. Smart spending and responsible choices often overlap, and buying used is a great example of both.",
    ],
    quiz: [
      {
        question: "What types of items are often a good value when bought used?",
        options: [
          "Only very cheap items worth under five dollars",
          "Books, sports equipment, instruments, games, and many electronics",
          "Food and personal care products",
        ],
        correctIndex: 1,
      },
      {
        question: "Where can you find quality used items?",
        options: [
          "Only at specialty stores that charge premium prices",
          "Thrift stores, resale apps, school boards, and family hand-me-downs",
          "Used items can only be found at garage sales",
        ],
        correctIndex: 1,
      },
      {
        question: "Besides saving money, what is another benefit of buying used?",
        options: [
          "Used items always come with warranties",
          "It is good for the environment by extending a product's useful life",
          "Used items are always better quality than new ones",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-04",
    title: "How Impulse Buying Drains Your Money",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Impulse buying — purchasing without planning — is one of the most common ways people overspend.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "zap",
    body: [
      "Impulse buying is when you buy something on the spot without having planned for it — because it caught your eye, because a friend bought one, or because it was 'on sale.' Nearly everyone does it occasionally, but habitual impulse buying can quietly drain a significant portion of your money over time.",
      "Stores and websites are carefully designed to trigger impulse purchases. Items placed near checkout counters, limited-time pop-ups on websites, and 'customers also bought' suggestions are all designed to encourage you to buy things you had not planned to buy. Knowing this helps you recognize when it is happening.",
      "The best defense against impulse buying is having a spending plan before you encounter temptation. Decide in advance what you are going to spend money on this week or this month. When something that was not in your plan catches your eye, simply add it to your want list and revisit it later — do not decide on the spot.",
    ],
    quiz: [
      {
        question: "What is impulse buying?",
        options: [
          "Buying something you have saved for over time",
          "Purchasing something on the spot without planning for it",
          "Buying items only when they are on sale",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are checkout counters stocked with small items in stores?",
        options: [
          "Because those items are the most important",
          "To trigger last-minute impulse purchases from shoppers",
          "To keep the store organized by size",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the best defense against impulse buying?",
        options: [
          "Avoiding all stores and websites",
          "Having a spending plan before encountering temptation",
          "Only carrying the exact amount of money you intend to spend",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-05",
    title: "Reading Price Tags the Smart Way",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Understanding what a price tag actually means helps you make better comparisons and avoid hidden costs.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "book",
    body: [
      "A price tag tells you the listed price, but the total cost of a purchase is often more than that number. Sales tax, shipping fees, required accessories, and subscription costs attached to a product can all add to the final amount you pay. Reading the full cost — not just the sticker price — helps you avoid surprises.",
      "When comparing prices, make sure you are comparing total costs including everything required to use the item. A product that looks cheaper might require batteries, a case, or an annual subscription that makes it more expensive overall than a competing item with a higher initial price.",
      "Also pay attention to unit pricing when shopping for consumable items — this shows the price per unit (per ounce, per sheet, per serving) rather than per package, which makes comparison much more accurate. The bigger package is not always the better deal.",
    ],
    quiz: [
      {
        question: "What can make the total cost of a purchase higher than the sticker price?",
        options: [
          "The store's color scheme",
          "Sales tax, shipping, required accessories, and subscriptions",
          "The time of day you purchase the item",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you compare when evaluating two competing products?",
        options: [
          "Only the initial price listed on the tag",
          "Total cost including everything required to use each item",
          "Which item is advertised more heavily",
        ],
        correctIndex: 1,
      },
      {
        question: "What does unit pricing tell you?",
        options: [
          "The total price of all items in the store",
          "The price per unit such as per ounce or per serving",
          "Whether the item is made in a single factory",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-06",
    title: "Quality vs Price: Which Matters More?",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Sometimes paying more for quality saves money in the long run — and sometimes it does not.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "award",
    body: [
      "Buying the cheapest option is not always the smartest choice. A pair of shoes that wears out in two months costs more over a year than a better-made pair that lasts two years at twice the price. This concept — evaluating the cost per use or cost over time — is called 'cost per wear' and applies to many purchases.",
      "Quality matters most for items you use frequently, that take physical wear and stress, or that need to perform reliably. For items you will use very rarely or that quickly become outdated, buying a cheaper option often makes more sense because the item does not need to last long.",
      "The key question is: how long and how often will I use this? A quality backpack that lasts three years of daily use is usually worth paying more for. A costume worn once to a single event is probably fine to buy inexpensively. Apply this thinking to each purchase for smarter decisions.",
    ],
    quiz: [
      {
        question: "What is the concept of 'cost per wear' or cost over time?",
        options: [
          "The amount you pay for cleaning an item",
          "Evaluating the price of an item relative to how long it lasts",
          "The discount you receive after using an item many times",
        ],
        correctIndex: 1,
      },
      {
        question: "For which types of items does quality matter most?",
        options: [
          "Items used very rarely or that quickly become outdated",
          "Items used frequently, under stress, or that need to perform reliably",
          "Any item that costs more than ten dollars",
        ],
        correctIndex: 1,
      },
      {
        question: "When does buying a cheaper option make more sense?",
        options: [
          "For items you use every single day",
          "For items used very rarely or that will quickly be replaced anyway",
          "When quality items are not available",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-07",
    title: "Spending on Experiences vs Things",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Research shows that spending money on memorable experiences often brings more lasting happiness than buying things.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "globe",
    body: [
      "Studies in psychology consistently find that people report greater long-term happiness from spending money on experiences — concerts, trips, sports events, cooking classes, camping trips — than from buying material things. The excitement of owning a new item fades quickly, while the memory of an experience tends to stay positive and can be shared with others.",
      "This does not mean material purchases are bad. A quality item that you use daily can bring real, ongoing value. The point is that when you have money to spend on wants, it is worth considering whether a shared experience — going to a sporting event with a friend, attending a local festival — might bring more lasting joy than another object.",
      "The best spenders balance both: they invest in experiences that create lasting memories and in quality items that genuinely improve their daily life. Being thoughtful about which category a purchase falls into — and whether the happiness it will bring is lasting — leads to spending you rarely regret.",
    ],
    quiz: [
      {
        question: "What do studies show about spending money on experiences vs things?",
        options: [
          "Things always bring more happiness than experiences",
          "Experiences often bring greater long-term happiness than material purchases",
          "Both are equally satisfying in the long run",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does the happiness from a new material item tend to fade quickly?",
        options: [
          "Because items break down and stop working",
          "Because novelty wears off once the excitement of having something new passes",
          "Because friends steal your items",
        ],
        correctIndex: 1,
      },
      {
        question: "What characterizes the best approach to balancing experiences and things?",
        options: [
          "Spending only on experiences and never on material goods",
          "Spending only on material goods since they last longer",
          "Balancing both by investing in lasting memories and quality daily-use items",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-ss-1214-08",
    title: "When Sales Are Actually Worth It",
    ageGroup: "12-14",
    category: "Habits",
    summary: "A sale is only a good deal if you would have bought the item anyway — otherwise it is just spending money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "percent",
    body: [
      "Sales and discounts feel exciting — getting something for less than its regular price feels like a win. But a sale is only a true saving if you were going to buy the item anyway and you genuinely need or want it. Buying something just because it is discounted is not saving money — it is spending money you would not have spent otherwise.",
      "Before buying a sale item, ask yourself: Would I buy this at full price? If the answer is yes, then taking advantage of the discount is genuinely smart. If the answer is no, then the sale is just a trigger encouraging you to spend money you did not plan to spend.",
      "The most effective use of sales is to plan ahead for them. If you know you will need new shoes for sports season, wait for a sale rather than buying immediately at full price. This approach — planning purchases around anticipated discounts — is how experienced shoppers save significant money without being impulsive.",
    ],
    quiz: [
      {
        question: "When is a sale actually a good deal?",
        options: [
          "Any time the discount is 50% or more",
          "When you were going to buy the item anyway",
          "When multiple people are buying the same item",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is buying something only because it is on sale not truly saving money?",
        options: [
          "Sale prices are often fake",
          "You are spending money you would not have spent otherwise",
          "Sales never last long enough to be useful",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the most effective way to use sales?",
        options: [
          "Buy as many sale items as possible to stockpile them",
          "Plan purchases ahead of time and wait for anticipated discounts",
          "Only shop during major holiday sales",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-09",
    title: "Return Policies: Your Financial Safety Net",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Understanding a store's return policy before you buy protects you from being stuck with something that does not work.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shield",
    body: [
      "Before making a significant purchase, it is worth spending thirty seconds learning the store's return policy. A return policy explains the rules for returning or exchanging an item — how many days you have, whether you need a receipt, and whether you receive a full refund or only store credit.",
      "Knowing the return policy before you buy protects your money. If you get home and discover the item is defective, does not fit, or is not what you expected, a good return policy means you can reverse the purchase. A poor return policy — or no return policy — means you are committed once you pay.",
      "Always keep your receipts for significant purchases until the return window has passed. Many stores require a receipt to process a return. Taking a photo of your receipt on your phone is an easy way to keep it safe without losing paper.",
    ],
    quiz: [
      {
        question: "What does a return policy tell you?",
        options: [
          "How much the item originally cost",
          "The rules for returning or exchanging an item after purchase",
          "Whether the item is popular with other customers",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you learn about a store's return policy?",
        options: [
          "Only if you already know you will want to return the item",
          "Before making a significant purchase",
          "After you have used the item for a few days",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you keep receipts for significant purchases?",
        options: [
          "To prove to friends that you bought the item yourself",
          "Many stores require a receipt to process a return",
          "Receipts increase the value of the item",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ss-1214-10",
    title: "Spending Money You Received as a Gift",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Gift money is real money, and applying the same smart spending principles to it leads to better outcomes.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "gift",
    body: [
      "Birthday money, holiday gifts, and surprise cash from relatives can feel different from earned money — like 'bonus' money with no strings attached. But gift money is still real money, and spending it thoughtlessly leads to the same regret as wasting any other kind of money.",
      "When you receive gift money, treat it the same way you would treat earned money: set aside a portion for savings, think before spending the rest, and choose purchases you will genuinely be glad about later. Resist the urge to spend it immediately just because it arrived unexpectedly.",
      "One particularly good use of gift money is to put it toward a savings goal that has been progressing slowly. A windfall of $30 or $50 can push a goal significantly closer to completion, giving you a great feeling of progress. Celebrating the gift by being intentional about how you use it is a way of honoring the person who gave it.",
    ],
    quiz: [
      {
        question: "Why should you apply smart spending principles to gift money?",
        options: [
          "Gift money is not real money and can be spent carelessly",
          "Gift money is real money and spending it thoughtlessly leads to regret",
          "Gift money must be saved and never spent",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do with a portion of gift money you receive?",
        options: [
          "Spend it all immediately since it was a gift",
          "Set a portion aside for savings before spending the rest",
          "Return it and ask for something specific instead",
        ],
        correctIndex: 1,
      },
      {
        question: "How can gift money help a savings goal?",
        options: [
          "It cannot — only earned money counts toward goals",
          "It can push the goal significantly closer to completion",
          "It doubles your savings automatically through interest",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Earning Money (10) ---
  {
    id: "lib-em-1214-01",
    title: "Ways to Earn Money at Home",
    ageGroup: "12-14",
    category: "Basics",
    summary: "There are many ways for young teens to earn money within their own household that go beyond a standard allowance.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "home",
    body: [
      "Earning money at home is a practical starting point for young people who want income before they can work a formal job. Common household opportunities include doing extra chores beyond your normal responsibilities, helping with yard work, washing cars, organizing spaces, or running errands for family members.",
      "The key distinction is identifying tasks that are outside your regular expected contributions and proposing a fair rate for completing them. Most parents and family members are happy to pay for genuine help with tasks that save them time or that they find difficult. A politely presented proposal — 'I would like to organize the garage for fifteen dollars, would that work?' — is often all it takes.",
      "Earning within your household also builds work habits, negotiation skills, and the understanding that income requires effort — skills that will serve you throughout your entire career, starting now.",
    ],
    quiz: [
      {
        question: "What makes a household task an earning opportunity vs a regular chore?",
        options: [
          "All household tasks should be paid",
          "Tasks beyond your regular expected contributions can be negotiated for payment",
          "Only outdoor tasks count as work",
        ],
        correctIndex: 1,
      },
      {
        question: "How should you propose getting paid for extra household tasks?",
        options: [
          "Wait until a family member asks if you want to be paid",
          "Politely propose the task and a fair rate",
          "Only accept payment if offered spontaneously",
        ],
        correctIndex: 1,
      },
      {
        question: "What important skills does earning money at home build?",
        options: [
          "Gaming skills and time alone",
          "Work habits, negotiation skills, and understanding that income requires effort",
          "Skills only useful for household chores",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-02",
    title: "Allowances: Why They Are Good Practice",
    ageGroup: "12-14",
    category: "Basics",
    summary: "An allowance is a training ground for money management skills you will use your entire life.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "dollar-sign",
    body: [
      "An allowance is a regular amount of money given to you — often weekly — to manage on your own. Whether it is tied to chores or given unconditionally, an allowance serves as a low-stakes practice environment for making real financial decisions. Mistakes made with an allowance are far less consequential than mistakes made with adult income.",
      "The goal of an allowance is not just to give you spending money — it is to give you experience with the fundamental skills of personal finance: deciding between spending and saving, prioritizing wants, and resisting impulse purchases. Every decision you make with allowance money is practice for larger decisions later.",
      "To get the most out of an allowance, take it seriously. Track it, save a portion, and make intentional decisions about how to spend the rest. Treat it like the mini income it is, and you will arrive at adulthood with financial habits that most people spend years trying to build.",
    ],
    quiz: [
      {
        question: "What is the main purpose of receiving an allowance?",
        options: [
          "To have spending money with no responsibility",
          "To practice real financial decision-making in a low-stakes environment",
          "To replace the need for a part-time job",
        ],
        correctIndex: 1,
      },
      {
        question: "What skills does managing an allowance help you develop?",
        options: [
          "Only the skill of spending money quickly",
          "Prioritizing wants, saving, and resisting impulse purchases",
          "Skills only relevant for extremely wealthy people",
        ],
        correctIndex: 1,
      },
      {
        question: "How should you approach your allowance to get the most benefit from it?",
        options: [
          "Spend it all as quickly as possible to learn from the experience of running out",
          "Take it seriously, track it, save a portion, and make intentional decisions",
          "Give it all to a parent to hold for safekeeping",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-03",
    title: "Starting a Simple Neighborhood Service",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Offering a simple, reliable service to neighbors is one of the best ways for young teens to earn consistent income.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "briefcase",
    body: [
      "A neighborhood service business requires no money to start and can generate consistent income with minimal overhead. Common services for young people include lawn mowing, leaf raking, snow shoveling, car washing, trash can moving, grocery runs for elderly neighbors, and watering plants for people who travel.",
      "The key to a successful neighborhood service is reliability and communication. Showing up when you say you will, doing the work to a consistent standard, and letting customers know if there is ever a schedule conflict builds the kind of trust that leads to repeat business and word-of-mouth referrals.",
      "Before starting, agree on a clear rate and what is included in the service. For lawn mowing, does the rate include edging? For car washing, does it include the inside? Clear agreements prevent misunderstandings and protect your time and earnings.",
    ],
    quiz: [
      {
        question: "What does a neighborhood service business require to start?",
        options: [
          "A business license and significant startup costs",
          "No money — it can start with just your time and effort",
          "A formal website and marketing materials",
        ],
        correctIndex: 1,
      },
      {
        question: "What builds trust with neighborhood service customers?",
        options: [
          "Charging the lowest price in the area",
          "Reliability, consistent quality, and clear communication",
          "Using the most expensive equipment",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is it important to agree on a clear rate before starting a service?",
        options: [
          "It allows you to charge more after finishing",
          "It prevents misunderstandings and protects your time and earnings",
          "Customers prefer not knowing the price until after",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-04",
    title: "Pet Sitting and Dog Walking",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Pet care services are in high demand and can generate steady income for responsible young people.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "heart",
    body: [
      "Pet sitting and dog walking are among the most in-demand services for young people to offer, particularly in neighborhoods with many pet owners. Many families need reliable, caring people to look after their pets while they are at work or on vacation. If you love animals, this is a natural fit.",
      "To start, offer your services to families you already know — neighbors, family friends, or relatives — before expanding to strangers. Build a track record of responsible care, ask satisfied customers for referrals, and you can grow your client list steadily over time.",
      "Rates for pet sitting and dog walking vary by area, but charging a fair price for quality, attentive care is better than charging the lowest possible rate. Pet owners typically care deeply about their animals and will pay for someone they trust. Your reliability and love for animals are your most valuable selling points.",
    ],
    quiz: [
      {
        question: "Why are pet services a good fit for young people who love animals?",
        options: [
          "Pet services require no responsibility",
          "There is genuine demand from families who need reliable pet care",
          "Pets can take care of themselves most of the time",
        ],
        correctIndex: 1,
      },
      {
        question: "Who should you offer pet services to first when starting out?",
        options: [
          "Strangers who post online ads",
          "Families you already know to build a track record",
          "The biggest pet owners in the neighborhood",
        ],
        correctIndex: 1,
      },
      {
        question: "What is more important than offering the lowest possible price for pet services?",
        options: [
          "Charging the highest price to appear professional",
          "Providing quality, attentive care that builds genuine trust",
          "Having professional certification",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-05",
    title: "Selling Things You No Longer Use",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Items sitting unused in your room have value — selling them converts clutter into money toward your goals.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "package",
    body: [
      "Most people have items they no longer use sitting around their homes — old games, books, sports equipment, clothes that no longer fit, or collectibles they have grown past. Rather than letting these items gather dust, selling them converts unused assets into cash you can direct toward goals that actually matter to you now.",
      "With a parent's guidance, items can be sold through multiple channels: local buy/sell groups, school classmates, garage sales, or trade-in programs at game stores. The best channel depends on the item type and how quickly you want to sell. A game store trade-in is fast but typically offers lower value; a direct sale takes more effort but usually earns more.",
      "Before selling, check what similar items are selling for so you price yours competitively. Be honest about the condition of your items — accurate descriptions build trust and prevent disputes. Always involve a parent when selling to strangers online.",
    ],
    quiz: [
      {
        question: "What is the benefit of selling items you no longer use?",
        options: [
          "You earn money to buy more items",
          "You convert unused items into cash for your current goals",
          "You can charge more than the item originally cost",
        ],
        correctIndex: 1,
      },
      {
        question: "Why might a direct sale earn more than a store trade-in?",
        options: [
          "Stores deliberately underpay to make a profit when reselling",
          "Direct sales are always illegal without a license",
          "Trade-ins offer more cash because they are more convenient",
        ],
        correctIndex: 0,
      },
      {
        question: "What should you do before setting a price for an item you want to sell?",
        options: [
          "Set the highest possible price",
          "Check what similar items are selling for to price competitively",
          "Ask a friend to set the price",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-06",
    title: "Helping Neighbors for Pay",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Offering practical help to neighbors creates income while building a reputation for reliability in your community.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "users",
    body: [
      "Neighbors often need help with practical tasks and are willing to pay someone trustworthy to do them. Beyond lawn care and snow removal, these tasks can include helping an elderly neighbor carry groceries, setting up technology, checking on a house while someone is away, or picking up packages.",
      "Start by knocking on a few neighbors' doors with a parent and introducing yourself. Explain that you are available for various tasks and leave a note with a parent's contact number. This simple, proactive approach often results in a steady stream of requests because many people need help but do not know where to find it.",
      "Always be on time, complete the task fully, and communicate any issues promptly. Your reputation in a neighborhood travels quickly in both directions — excellent service leads to referrals, and unreliable service closes doors. Treat every small job as if it were the most important job.",
    ],
    quiz: [
      {
        question: "What types of tasks can young people offer to neighbors beyond lawn care?",
        options: [
          "Only outdoor tasks involving physical labor",
          "Tech help, grocery assistance, package collection, and house checks",
          "Tasks requiring professional training only",
        ],
        correctIndex: 1,
      },
      {
        question: "What simple action can introduce you to potential neighbor customers?",
        options: [
          "Posting flyers without meeting them",
          "Knocking on doors with a parent and introducing yourself",
          "Waiting for neighbors to come to you",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does your reputation in a neighborhood matter?",
        options: [
          "It does not matter for small jobs",
          "Excellent service leads to referrals while poor service closes doors",
          "It only matters after you turn 18",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-07",
    title: "Turning a Hobby Into Income",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Skills and hobbies you already have can sometimes be turned into small income streams.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "star",
    body: [
      "Many hobbies develop real skills that others are willing to pay for. If you are skilled at drawing, you might offer to create personalized portraits or cards. If you love baking, you might sell treats at school events or to neighbors. If you are great at a particular game, you might offer tutoring sessions to younger players. Hobbies often hide untapped earning potential.",
      "The key is identifying what you do well and who might want to pay for it. Not every hobby is equally monetizable, and that is fine — some hobbies are best kept purely for enjoyment. But if your hobby produces something others value, it is worth exploring whether there is a small market for it.",
      "Starting small and informal is usually the right approach — take on a few projects, see how it goes, and only expand if the experience is enjoyable. Turning a hobby into work can sometimes diminish its joy, so be honest with yourself about whether the combination feels right.",
    ],
    quiz: [
      {
        question: "What is an example of turning a hobby into income?",
        options: [
          "Playing video games alone all day",
          "Selling baked goods at school events if you enjoy baking",
          "Buying hobby supplies to resell later",
        ],
        correctIndex: 1,
      },
      {
        question: "What key question helps you identify if a hobby can generate income?",
        options: [
          "Is my hobby expensive to pursue?",
          "Who might be willing to pay for what my hobby produces?",
          "Did a famous person build a career from this hobby?",
        ],
        correctIndex: 1,
      },
      {
        question: "What risk should you be aware of when turning a hobby into income?",
        options: [
          "You might become too successful",
          "Turning a hobby into work can sometimes diminish the joy of it",
          "Hobbies are never valued by others",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-08",
    title: "Understanding the Value of Your Time",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Your time is a finite resource with real value — understanding this helps you decide which opportunities are worth pursuing.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "clock",
    body: [
      "Time is the one resource you can never get more of. Every hour you spend on one activity is an hour not spent on another. This concept — the idea that using time has a cost — is called 'opportunity cost,' and understanding it helps you make smarter decisions about how to spend your time, including when earning money.",
      "If someone offers to pay you two dollars to help with a task that takes two hours, that works out to one dollar per hour. Is one dollar per hour the best use of two hours of your time? That depends on your alternatives, but asking the question is the important step. Evaluating the return on your time prevents you from undervaluing yourself.",
      "As you develop skills and build a reputation, the value of your time should increase. Someone who mows lawns reliably and well can charge more than someone who is just starting out. Continuously improving the quality of your work is how you earn the right to charge more over time.",
    ],
    quiz: [
      {
        question: "What is opportunity cost?",
        options: [
          "The cost of buying equipment to do a job",
          "The idea that choosing one activity means not being able to do another",
          "The cost of getting to a job location",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is it important to calculate your hourly rate when accepting a job?",
        options: [
          "To make sure you are charging legally",
          "To avoid undervaluing your time by taking low-return work",
          "Because all jobs require a formal rate card",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you earn the right to charge more for your services over time?",
        options: [
          "By simply asking for more money",
          "By continuously improving the quality of your work",
          "By doing the same work for a longer period",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-09",
    title: "Tracking Your Earnings",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Keeping a simple record of what you earn builds financial awareness and helps you plan effectively.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "bar-chart-2",
    body: [
      "Many young people earn money from multiple small sources — allowance, odd jobs, selling items, gifts — without ever adding it all up. Tracking your earnings gives you an accurate picture of your income, which makes saving and spending decisions much more informed and effective.",
      "A simple tracking method is a notebook or phone note where you record the date, source, and amount of every dollar you receive. Reviewing this list weekly or monthly shows you which income sources are most reliable, how your total earnings trend over time, and how much you actually have available to manage.",
      "Tracking also creates accountability. When you can see your earnings clearly, you can see whether your savings rate is meeting your goals. If your goal is to save 50% of earnings and your log shows you have only saved 20%, you have concrete information to motivate an adjustment.",
    ],
    quiz: [
      {
        question: "Why is tracking your earnings from multiple sources important?",
        options: [
          "It is required by tax law even for young people",
          "It gives you an accurate picture of your income for better decisions",
          "It impresses potential employers",
        ],
        correctIndex: 1,
      },
      {
        question: "What should a simple earnings tracker include?",
        options: [
          "Only the total amount at the end of the month",
          "The date, source, and amount of every dollar you receive",
          "Only income from formal jobs",
        ],
        correctIndex: 1,
      },
      {
        question: "How does tracking earnings help you stay on your savings goals?",
        options: [
          "It automatically transfers money to savings",
          "It provides concrete data to see if your savings rate is meeting your goals",
          "It reminds you to spend less on entertainment",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-em-1214-10",
    title: "Save Something From Every Dollar You Earn",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Building the habit of saving a portion of every income source — no matter how small — creates lasting financial discipline.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "save",
    body: [
      "One of the most powerful financial habits you can build is saving a portion of every single dollar that comes in — regardless of the source or the amount. Five dollars from a neighbor? Save a portion. Twenty dollars from a birthday? Save a portion. This rule applies without exception, which is what makes it effective.",
      "Deciding in advance what percentage you will always save — 10%, 20%, 30% — removes the decision from your future self. You do not have to decide whether to save each time money arrives; the rule already made that decision. This prevents the rationalization of 'I'll skip saving this time' from ever starting.",
      "The specific percentage matters less than the consistency. Someone who saves 10% of every dollar, without exception, will accumulate more than someone who saves 50% inconsistently. The habit — practiced for years — is the real foundation of financial stability.",
    ],
    quiz: [
      {
        question: "Why should you save from every income source, including small or unexpected amounts?",
        options: [
          "Banks require you to deposit everything you receive",
          "It builds the habit of consistent saving regardless of the amount",
          "Small amounts do not count toward savings",
        ],
        correctIndex: 1,
      },
      {
        question: "What benefit comes from deciding your savings percentage in advance?",
        options: [
          "You can change the percentage whenever it is convenient",
          "It removes the temptation to rationalize skipping savings each time",
          "It guarantees a higher interest rate at the bank",
        ],
        correctIndex: 1,
      },
      {
        question: "Which habit leads to greater savings over time?",
        options: [
          "Saving a large percentage inconsistently",
          "Saving a consistent percentage every time without exception",
          "Waiting until you have a large amount before saving",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Banking Basics (10) ---
  {
    id: "lib-bb-1214-01",
    title: "What Is a Bank and Why Use One?",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Banks are institutions that keep your money safe, help it grow, and make everyday financial transactions possible.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "briefcase",
    body: [
      "A bank is a financial institution that holds your money safely, allows you to deposit and withdraw funds when needed, and provides services like debit cards, online banking, and transfers. Banks are regulated by the government, meaning they operate under rules designed to protect your money.",
      "In the United States, deposits in bank accounts are insured by the FDIC (Federal Deposit Insurance Corporation) up to $250,000. This means that even if a bank has financial problems, your money is protected. Keeping money in a bank is significantly safer than keeping large amounts of cash at home.",
      "Banks also offer the convenience of managing money without handling physical cash — you can pay for things digitally, send money to others, and track all your transactions electronically. These features make managing money much easier and more organized.",
    ],
    quiz: [
      {
        question: "What does FDIC insurance protect?",
        options: [
          "Only investments in the stock market",
          "Your bank deposits up to $250,000",
          "Physical cash kept at home",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are banks safer than keeping large amounts of cash at home?",
        options: [
          "Banks earn you more money by gambling with your funds",
          "Bank deposits are government-insured and protected even if the bank has problems",
          "Cash at home is illegal to keep in large amounts",
        ],
        correctIndex: 1,
      },
      {
        question: "What banking feature makes managing money more organized?",
        options: [
          "Physical cash that does not need to be tracked",
          "Electronic tracking of all transactions",
          "Unlimited free cash withdrawals",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-02",
    title: "Checking Accounts vs Savings Accounts",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Checking accounts are for everyday spending while savings accounts are designed for keeping money longer term.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "layers",
    body: [
      "A checking account is designed for frequent transactions — spending, paying bills, and accessing cash. Money in a checking account is always available, and it is linked to a debit card for purchases. Most checking accounts do not pay significant interest, because the money is meant to be used regularly.",
      "A savings account is designed for money you want to hold onto rather than spend immediately. Savings accounts typically pay a small amount of interest, which means the bank pays you a small percentage for keeping your money there. This makes a savings account the right place for your savings goals.",
      "Using both types of accounts together — keeping spending money in checking and savings goals in savings — is a simple and effective way to stay organized and prevent yourself from accidentally spending what you meant to save.",
    ],
    quiz: [
      {
        question: "What is a checking account primarily designed for?",
        options: [
          "Long-term savings and investment",
          "Frequent everyday transactions like spending and paying bills",
          "Keeping money you will not touch for years",
        ],
        correctIndex: 1,
      },
      {
        question: "What is one advantage of a savings account over a checking account?",
        options: [
          "Savings accounts allow more withdrawals per day",
          "Savings accounts typically pay interest on the money you keep there",
          "Savings accounts come with a debit card for spending",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does using both a checking and savings account help you stay organized?",
        options: [
          "Having two accounts doubles your interest earnings",
          "It separates spending money from savings so you do not accidentally spend what you meant to save",
          "Banks charge lower fees if you have both types",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-03",
    title: "How a Debit Card Works",
    ageGroup: "12-14",
    category: "Basics",
    summary: "A debit card lets you spend money you already have in your bank account — it is not borrowed money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "credit-card",
    body: [
      "A debit card is linked directly to your bank account. When you use it to make a purchase, the money is subtracted from your account balance immediately — or within a day or two. This means you can only spend money that is actually in your account. If you try to spend more than your balance, the transaction is typically declined.",
      "Debit cards are accepted almost everywhere credit cards are and work the same way for the person making the purchase. The key difference is that credit cards let you spend money you do not have yet (borrowing it and paying it back later), while debit cards only let you spend what you currently have.",
      "Using a debit card responsibly means regularly checking your balance so you know how much is available. It also means keeping track of purchases so you are not surprised by your balance. Most banks provide apps that show your transactions in real time, which makes this easy.",
    ],
    quiz: [
      {
        question: "What happens when you use a debit card for a purchase?",
        options: [
          "You borrow money from the bank to pay later",
          "The money is subtracted from your account balance immediately",
          "The bank pays for the item and sends you a bill monthly",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the key difference between a debit card and a credit card?",
        options: [
          "Debit cards are accepted in fewer places than credit cards",
          "Debit cards use money you already have; credit cards let you borrow money",
          "Debit cards charge higher interest rates",
        ],
        correctIndex: 1,
      },
      {
        question: "What is an important habit for responsible debit card use?",
        options: [
          "Spending as close to your balance as possible each week",
          "Regularly checking your balance so you know what is available",
          "Never using the card for purchases under twenty dollars",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-04",
    title: "Why Banks Are Safer Than Keeping Cash",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Keeping money in a bank protects it from loss, theft, and accidents in ways that cash at home cannot.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shield",
    body: [
      "Cash kept at home is vulnerable in ways that bank deposits are not. Physical cash can be lost, stolen, destroyed in a fire or flood, or simply forgotten. If cash at home disappears, it is gone permanently with no recourse. Bank deposits, by contrast, are tracked electronically and protected by government insurance.",
      "If your debit card is lost or stolen, you can report it to the bank immediately and they will freeze the card and issue a new one. Any unauthorized charges can be disputed. This level of protection does not exist for physical cash — once it is stolen, it cannot be recovered.",
      "This does not mean you should never carry cash — having a small amount for immediate purchases is perfectly reasonable. But significant savings should always be in a bank account, not stored at home, where they are fully protected and earning at least some interest.",
    ],
    quiz: [
      {
        question: "What makes cash at home more vulnerable than money in a bank?",
        options: [
          "Banks hide your money so you cannot access it",
          "Cash can be lost, stolen, or destroyed and is gone permanently",
          "Cash does not count as real money",
        ],
        correctIndex: 1,
      },
      {
        question: "What can you do if your debit card is lost or stolen?",
        options: [
          "Nothing — the money is gone just like cash",
          "Report it to the bank to freeze the card and dispute unauthorized charges",
          "Wait for the bank to notice the problem automatically",
        ],
        correctIndex: 1,
      },
      {
        question: "Where should significant savings always be kept?",
        options: [
          "In a safe at home for easy access",
          "In a bank account where they are protected and can earn interest",
          "Converted to gift cards for safety",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-05",
    title: "What Is Interest and How Does It Work?",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Interest is money paid to you for keeping savings in a bank — your money literally earns more money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "percent",
    body: [
      "When you keep money in a savings account, the bank pays you a percentage of your balance as interest. This is the bank's way of thanking you for letting them use your money (banks lend your deposits to others and earn profit from it). You earn this interest simply by leaving your money in the account.",
      "Interest is expressed as an annual percentage rate (APR). If your savings account pays 2% annual interest and you have $100 in it, you will earn $2 over a year — bringing your balance to $102 without doing anything extra. Over time, this compounds: the interest you earn also starts earning interest, growing your balance faster.",
      "While interest rates on basic savings accounts are often small, the habit of keeping savings in an interest-bearing account rather than under a mattress means your money is always working for you rather than sitting idle. As you save larger amounts, interest earnings become more meaningful.",
    ],
    quiz: [
      {
        question: "Why does a bank pay you interest on your savings?",
        options: [
          "Because you are a loyal customer",
          "Because the bank uses your deposits to make loans and pays you a share",
          "Because government law requires banks to give money to customers",
        ],
        correctIndex: 1,
      },
      {
        question: "If you have $100 in an account earning 2% annual interest, how much will you have after one year?",
        options: ["$100", "$102", "$120"],
        correctIndex: 1,
      },
      {
        question: "What does it mean for interest to compound?",
        options: [
          "Interest is paid only once per year",
          "The interest you earn also starts earning interest over time",
          "You must pay taxes on all interest immediately",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-06",
    title: "Reading a Simple Bank Statement",
    ageGroup: "12-14",
    category: "Basics",
    summary: "A bank statement is a record of your account activity — learning to read it keeps you in control of your money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "book",
    body: [
      "A bank statement shows all the activity in your account over a period of time — usually one month. It lists every deposit (money added), every withdrawal or purchase (money taken out), and your running balance after each transaction. Reading your statement regularly is how you verify that every transaction is accurate.",
      "When reviewing a statement, compare each transaction to your own spending record. If you see a charge you do not recognize, report it to the bank immediately — it could be an error or a fraudulent charge. Banks take these reports seriously and will investigate.",
      "Most banks now provide digital statements through their app or website, which update in real time rather than just once a month. Checking your account regularly — even briefly — rather than waiting for a monthly statement is the best way to catch any issues early.",
    ],
    quiz: [
      {
        question: "What does a bank statement show?",
        options: [
          "Only your current balance",
          "All deposits, withdrawals, and your running balance over a period of time",
          "Your credit score and loan history",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do if you see a charge on your statement you do not recognize?",
        options: [
          "Ignore it — banks make small errors regularly",
          "Report it to the bank immediately to investigate",
          "Wait until the next statement to see if it disappears",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is checking your account regularly better than waiting for a monthly statement?",
        options: [
          "Monthly statements are always wrong",
          "Checking regularly lets you catch issues early rather than weeks later",
          "Banks charge fees if you do not check frequently",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-07",
    title: "Deposits and Withdrawals Explained",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Understanding how money moves in and out of a bank account is the foundation of managing it well.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "trending-up",
    body: [
      "A deposit is money you add to your bank account — cash you hand to a teller, a check you deposit by photo through an app, or a direct transfer from another account. Each deposit increases your balance. Making regular deposits — especially from savings — is how your balance grows over time.",
      "A withdrawal is money you take out of your account — cash from an ATM, a debit card purchase, a bill payment. Each withdrawal decreases your balance. Managing the balance between deposits and withdrawals — making sure deposits regularly exceed withdrawals — is the fundamental skill of account management.",
      "It is important to know approximately what your balance is before making a withdrawal or purchase. Spending more than your available balance leads to a declined transaction or, in some cases, an overdraft fee. Checking your balance through your bank's app takes seconds and prevents these problems.",
    ],
    quiz: [
      {
        question: "What is a deposit?",
        options: [
          "Money you take out of your bank account",
          "Money you add to your bank account",
          "A fee charged by the bank",
        ],
        correctIndex: 1,
      },
      {
        question: "What does it mean to manage deposits and withdrawals well?",
        options: [
          "Making sure you withdraw as much as possible each month",
          "Ensuring that deposits regularly exceed withdrawals over time",
          "Keeping deposits and withdrawals exactly equal",
        ],
        correctIndex: 1,
      },
      {
        question: "What can happen if you spend more than your available account balance?",
        options: [
          "The bank automatically adds more money to cover it",
          "The transaction is declined or you are charged an overdraft fee",
          "Nothing — the bank resolves it without any consequence",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-08",
    title: "Staying Safe with Online Banking",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Online banking is convenient and secure when used with proper safety habits — a few rules protect you fully.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "lock",
    body: [
      "Online banking lets you check balances, transfer money, and pay bills from your phone or computer without visiting a branch. It is extremely convenient, but it requires following basic security practices to keep your account safe from unauthorized access.",
      "The most important rules are: use a strong, unique password for your banking app that you do not use anywhere else; never access your bank account on public Wi-Fi without a VPN; log out of banking apps when you are done using them; and enable two-factor authentication if your bank offers it.",
      "Legitimate banks will never ask for your password, PIN, or full account number by email or text message. If you ever receive a message claiming to be from your bank and asking for this information, do not respond — report it to your bank's fraud line instead.",
    ],
    quiz: [
      {
        question: "What is an important rule for your banking password?",
        options: [
          "Use the same password as your email for easy remembering",
          "Use a strong, unique password not used anywhere else",
          "Share it with a trusted friend for emergencies",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do if a message claims to be from your bank and asks for your password?",
        options: [
          "Reply with the password since the bank is asking",
          "Do not respond — report it to your bank's fraud line",
          "Forward the message to a parent and let them decide",
        ],
        correctIndex: 1,
      },
      {
        question: "What is two-factor authentication?",
        options: [
          "Using two different bank accounts simultaneously",
          "An extra security step requiring a second verification beyond your password",
          "A feature that doubles your interest rate",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-09",
    title: "What Happens When You Overdraft?",
    ageGroup: "12-14",
    category: "Basics",
    summary: "An overdraft happens when you spend more than your account balance — and it almost always costs you extra money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "zap",
    body: [
      "An overdraft occurs when you spend more money than you have in your account. Some banks allow the transaction to go through anyway and then charge you an overdraft fee — typically $25 to $35 per incident. Other banks simply decline the transaction, which avoids the fee but can be embarrassing if it happens at checkout.",
      "Overdrafts are avoidable with one simple habit: always know approximately what your balance is before making a purchase. Checking your bank app takes ten seconds and completely prevents the problem. This is especially important for debit card users who may not track individual purchases carefully.",
      "If you do overdraft, address it immediately. Deposit money to bring your balance positive as soon as possible, and review your transactions to understand what happened. Some banks will reverse an overdraft fee once if you call and ask politely — but this is a one-time goodwill gesture, not a guarantee.",
    ],
    quiz: [
      {
        question: "What is an overdraft?",
        options: [
          "Earning more interest than expected",
          "Spending more money than you have in your account",
          "Depositing a very large amount at once",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the simplest way to avoid overdrafts?",
        options: [
          "Only carry cash and never use a debit card",
          "Check your account balance before making purchases",
          "Keep your account empty so there is nothing to overdraft",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do if you overdraft your account?",
        options: [
          "Close the account and open a new one",
          "Deposit money immediately to bring the balance positive and review what happened",
          "Ignore it — banks automatically correct overdrafts",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bb-1214-10",
    title: "Opening Your First Bank Account",
    ageGroup: "12-14",
    category: "Basics",
    summary: "Opening a bank account is a significant milestone — knowing what to expect makes the process smooth and confident.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "check-circle",
    body: [
      "Most young people under 18 open a joint bank account with a parent or guardian, which means the adult is also on the account and can monitor it. This is standard practice and actually beneficial — you get parental guidance while having real account experience. Many banks offer accounts specifically designed for teens with no fees.",
      "To open an account, you will typically need a government-issued ID or birth certificate, a Social Security number, and a parent present. Some banks allow this process to be done online, while others require a branch visit. Research a few options before deciding — compare fees, minimum balances, and app quality.",
      "Once your account is open, set up the app, learn to check your balance, and make your first deposit. Start building the habit of logging in regularly to review your transactions. This small routine — checking in on your financial accounts — is one of the most important habits you can build now.",
    ],
    quiz: [
      {
        question: "Why do most people under 18 open a joint account with a parent?",
        options: [
          "Banks do not trust teenagers with their own accounts",
          "It is standard practice that allows parental guidance while building real experience",
          "Joint accounts earn higher interest rates",
        ],
        correctIndex: 1,
      },
      {
        question: "What documents are typically needed to open a teen bank account?",
        options: [
          "A credit score and employment history",
          "A government-issued ID or birth certificate, Social Security number, and a parent present",
          "Only a parent's signature",
        ],
        correctIndex: 1,
      },
      {
        question: "What habit should you build after opening your first account?",
        options: [
          "Checking your balance only at the end of the month",
          "Regularly logging in to review your transactions",
          "Keeping all your money in cash instead",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Budgeting (10) ---
  {
    id: "lib-bud-1214-01",
    title: "What Is a Budget?",
    ageGroup: "12-14",
    category: "Planning",
    summary: "A budget is a plan for your money — it tells your dollars where to go before they arrive.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "pie-chart",
    body: [
      "A budget is a plan that shows how you will use your money over a specific period of time — usually a week or a month. It lists your expected income (money coming in) and your planned expenses and savings (money going out). When income and planned uses are balanced, you have a complete budget.",
      "Without a budget, money has a way of disappearing without clear direction. You might earn twenty dollars and have no idea where it went by the end of the week. A budget gives every dollar a job — it answers the question 'where will this money go?' before the money arrives.",
      "Budgets do not need to be complicated. A simple list of how much you expect to earn and how you plan to divide it among saving, spending, and any obligations is a complete budget. The simpler it is, the more likely you are to actually use it.",
    ],
    quiz: [
      {
        question: "What does a budget do?",
        options: [
          "It tells you how much money to earn",
          "It plans where your money will go before it arrives",
          "It automatically saves money without your involvement",
        ],
        correctIndex: 1,
      },
      {
        question: "What problem does having a budget solve?",
        options: [
          "It ensures you always have extra money left over",
          "It prevents money from disappearing without clear direction",
          "It guarantees you will never overspend",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes a budget most likely to be used consistently?",
        options: [
          "Making it as detailed and complex as possible",
          "Having a professional accountant create it",
          "Keeping it simple so it is easy to follow",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-bud-1214-02",
    title: "Creating Your First Simple Budget",
    ageGroup: "12-14",
    category: "Planning",
    summary: "Building your first budget takes less than five minutes and immediately gives you more control over your money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "bar-chart-2",
    body: [
      "Creating your first budget starts with one question: how much money do you receive in a typical week or month? This is your income. If it varies, use an average or the minimum amount you reliably receive. This number is the foundation everything else is built on.",
      "Next, decide how to divide that income. A simple starting framework: 50% for saving, 40% for spending on wants, and 10% for giving. You can adjust these percentages to fit your situation and goals. What matters is that the percentages add up to 100% — every dollar gets assigned somewhere.",
      "Write it down. 'Income: $20/week. Saving: $10. Spending: $8. Giving: $2.' That is a real budget. Follow it for one week and see how it feels. Adjust anything that is not working. Your first budget does not need to be perfect — it needs to be a starting point.",
    ],
    quiz: [
      {
        question: "What is the foundation of a budget?",
        options: [
          "A list of everything you want to buy",
          "Your income — how much money you receive in a period of time",
          "A loan from your parents",
        ],
        correctIndex: 1,
      },
      {
        question: "What does it mean for percentages in a budget to add up to 100%?",
        options: [
          "You will spend every dollar on things you enjoy",
          "Every dollar is assigned somewhere so none is unaccounted for",
          "You have saved more than you spent",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do if your first budget does not feel quite right?",
        options: [
          "Give up and try managing without a budget",
          "Follow it strictly forever without changes",
          "Adjust it based on what you learn from using it",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-bud-1214-03",
    title: "Income vs Expenses: The Big Picture",
    ageGroup: "12-14",
    category: "Planning",
    summary: "Understanding the relationship between money coming in and money going out is the core of financial health.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "trending-up",
    body: [
      "Income is all the money you receive — allowance, money from jobs, gifts, and any other source. Expenses are all the ways you use money — spending on wants, saving (yes, saving counts as an expense in a budget because you are directing that money somewhere specific), and any obligations.",
      "Financial health is simple in concept: income should be greater than or equal to spending. When you spend less than you earn, the difference can be saved or invested. When you spend more than you earn, you are either dipping into existing savings or going into debt — neither of which is sustainable long-term.",
      "Tracking both sides — income and expenses — even roughly for a month will reveal patterns you did not know existed. You might discover that small, frequent purchases are adding up to much more than you realized, or that your income is higher than you thought but you have nothing to show for it.",
    ],
    quiz: [
      {
        question: "In a budget, what counts as an expense?",
        options: [
          "Only money spent on wants",
          "All money directed somewhere — including savings and giving",
          "Only regular monthly bills",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens when you consistently spend more than you earn?",
        options: [
          "Your income automatically increases to compensate",
          "You dip into savings or go into debt, neither of which is sustainable",
          "Banks provide extra funds to cover the difference",
        ],
        correctIndex: 1,
      },
      {
        question: "What can tracking income and expenses for one month reveal?",
        options: [
          "Patterns you did not know existed, like surprising spending totals",
          "Your future income predictions",
          "Only your bank account balance",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "lib-bud-1214-04",
    title: "The Envelope Method for Beginners",
    ageGroup: "12-14",
    category: "Planning",
    summary: "The envelope method makes budgeting physical and visual by literally dividing money into labeled envelopes.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "package",
    body: [
      "The envelope method is one of the oldest and simplest budgeting systems. You create a labeled envelope for each budget category — Saving, Spending, Giving — and physically place the designated cash in each envelope. When an envelope is empty, that category is done for the period. You cannot spend from one envelope using another's money.",
      "This system works especially well for people just starting to budget because it makes money management visible and concrete. When your Spending envelope is running low, you can see it physically — which is a more powerful constraint than an abstract number in a spreadsheet.",
      "You can adapt the envelope method without physical cash by using separate labeled jars, containers, or even separate savings categories if your bank allows it. The key principle — dividing money into designated pools before you spend — is what makes the system effective regardless of the format you use.",
    ],
    quiz: [
      {
        question: "What is the core rule of the envelope method?",
        options: [
          "You can borrow from one envelope when another runs out",
          "When an envelope is empty, that category is done for the period",
          "All envelopes must be emptied by the end of each week",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does the envelope method work well for beginners?",
        options: [
          "It automatically invests your savings",
          "It makes money management visible and physically concrete",
          "It requires no math whatsoever",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the key principle behind the envelope method?",
        options: [
          "Spending freely until you run out of money",
          "Dividing money into designated pools before you begin spending",
          "Using only cash for all purchases",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bud-1214-05",
    title: "Tracking Where Your Money Really Goes",
    ageGroup: "12-14",
    category: "Planning",
    summary: "Most people are surprised when they first track their spending — the numbers rarely match what they expected.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "compass",
    body: [
      "Many people have a mental picture of where their money goes that is significantly different from the reality. They believe they spend a modest amount on food or entertainment, and then discover when tracking carefully that those categories consume far more than estimated. This gap between perceived and actual spending is where most budgets fail.",
      "Tracking your spending means recording every purchase — even small ones like a snack or a game token — for a defined period, typically one to four weeks. At the end, categorize and add up the totals. The result is usually surprising and almost always clarifying.",
      "You do not need to track forever — just long enough to build an accurate picture of your patterns. Once you know your real spending habits, you can make informed decisions about where to adjust. Without this data, budgeting is guesswork.",
    ],
    quiz: [
      {
        question: "Why do many people's mental pictures of spending differ from reality?",
        options: [
          "They deliberately underestimate their spending",
          "Small, frequent purchases add up without being noticed",
          "Banks make errors on statements",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the right approach to tracking spending?",
        options: [
          "Track only large purchases over twenty dollars",
          "Record every purchase, including small ones, for one to four weeks",
          "Only track spending on wants, not needs",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is real spending data important for budgeting?",
        options: [
          "It allows you to budget with accurate information instead of guesswork",
          "It automatically reduces your spending",
          "It proves to others that you are being responsible",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "lib-bud-1214-06",
    title: "Adjusting Your Budget When Life Changes",
    ageGroup: "12-14",
    category: "Planning",
    summary: "A budget is a living plan — when your income or priorities change, your budget should change with them.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "tool",
    body: [
      "A budget is not a fixed rule set in stone — it is a flexible plan that should evolve as your life changes. If your income increases, your savings contribution should increase too. If a new expense appears — a school activity, a hobby cost — your budget should reflect it. Updating your budget regularly keeps it useful.",
      "Review your budget at least once a month. Ask yourself: Is my income the same? Did I hit my savings goal? Are any categories consistently over or under? Use the answers to make small adjustments. A few minutes of review prevents small drifts from becoming large problems.",
      "The goal is not to have a perfect budget — it is to have a budget that reflects your current reality and is actively helping you make good decisions. An outdated budget that no longer matches your life is not helpful. Keep it current and it will keep working for you.",
    ],
    quiz: [
      {
        question: "What should you do when your income or priorities change?",
        options: [
          "Keep the same budget and adjust behavior instead",
          "Update your budget to reflect your new reality",
          "Stop budgeting until things settle down",
        ],
        correctIndex: 1,
      },
      {
        question: "How often should you review your budget?",
        options: [
          "Only when something goes wrong",
          "Once a year during a major review",
          "At least once a month to make small adjustments",
        ],
        correctIndex: 2,
      },
      {
        question: "What makes a budget useful over time?",
        options: [
          "Following it exactly as written forever",
          "Keeping it current so it reflects your real situation",
          "Making it as complex as possible",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bud-1214-07",
    title: "Making Room for Fun in Your Budget",
    ageGroup: "12-14",
    category: "Planning",
    summary: "A budget that includes no room for enjoyment is one you will not follow — building in fun money makes budgets sustainable.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "heart",
    body: [
      "One of the biggest reasons people abandon budgets is that they make them too restrictive — no spending on anything enjoyable, just savings and obligations. This approach treats a budget like punishment rather than a tool, and it rarely lasts more than a few weeks. A sustainable budget makes room for things you enjoy.",
      "Fun money is a designated budget category for enjoyment — eating out with friends, going to a movie, buying something you want. When this category is built into your budget, you can spend on enjoyment without guilt because it was planned. And when the fun budget runs out, you know to wait until next period rather than overspending.",
      "The size of your fun money category depends on your income and goals. But even a small amount — ten percent of your weekly allowance — can go a long way when spent intentionally. The key is that it is planned, limited, and guilt-free within its boundaries.",
    ],
    quiz: [
      {
        question: "Why do overly restrictive budgets often fail?",
        options: [
          "They always result in debt",
          "They treat budgeting as punishment rather than a useful tool",
          "Banks penalize people for saving too much",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the benefit of having a designated fun money category in your budget?",
        options: [
          "You can spend unlimited amounts on entertainment",
          "You can enjoy spending without guilt because it was planned",
          "Fun expenses count as savings for tax purposes",
        ],
        correctIndex: 1,
      },
      {
        question: "When your fun money budget runs out for the week, what should you do?",
        options: [
          "Borrow from your savings category",
          "Wait until the next period when fun money replenishes",
          "Add more fun money by reducing savings",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bud-1214-08",
    title: "What to Do When You Go Over Budget",
    ageGroup: "12-14",
    category: "Planning",
    summary: "Going over budget occasionally is normal — what matters is how you respond and what you learn from it.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shield",
    body: [
      "Going over budget at some point is virtually guaranteed — unexpected expenses arise, temptations occur, and mistakes happen. The important thing is not perfection but response. When you notice you have spent more than planned in a category, the right move is to acknowledge it, understand why, and adjust.",
      "When you overspend in one category, reduce spending in another to compensate — if you spent extra on food, spend less on entertainment that week. This prevents a small overage from snowballing into a larger problem. It also teaches you that budget categories are connected and that resources are finite.",
      "After an overspend, review what caused it. Was it an unexpected expense you should add to the budget going forward? Was it an impulse purchase you could prevent with better habits? Each overspend is a learning opportunity — not a failure — if you use it to improve your approach.",
    ],
    quiz: [
      {
        question: "What is the right response when you notice you have gone over budget in a category?",
        options: [
          "Stop budgeting since it clearly is not working",
          "Acknowledge it, understand why, and adjust by reducing another category",
          "Borrow money to cover the overage",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you compensate for overspending in one budget category?",
        options: [
          "Reduce spending in another category to balance it out",
          "Add income by asking for a larger allowance",
          "Ignore it since small overages do not matter",
        ],
        correctIndex: 0,
      },
      {
        question: "What should you do after reviewing an overspend?",
        options: [
          "Punish yourself by reducing the fun money category permanently",
          "Use it as a learning opportunity to improve your approach",
          "Tell no one about it",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bud-1214-09",
    title: "Budgeting for a Special Event",
    ageGroup: "12-14",
    category: "Planning",
    summary: "Planning the cost of a specific event in advance prevents it from derailing your regular savings and spending.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "star",
    body: [
      "Whether it is a school trip, a friend's birthday party, a sports season, or a holiday, special events come with costs that can surprise your budget if you have not planned for them. The solution is to identify upcoming events early and work their costs into your budget ahead of time.",
      "Start by estimating the full cost of the event: transportation, food, an activity fee, a gift, or whatever applies. Then work backward from the event date to determine how much to set aside each week from now until then. Divide the total by the number of weeks available and you have a weekly savings target for that specific event.",
      "Adding a small buffer — ten to fifteen percent above your estimate — protects against costs that end up higher than expected. People who plan event costs in advance almost always have a more relaxed and enjoyable experience because the financial stress is eliminated before the event even begins.",
    ],
    quiz: [
      {
        question: "When should you plan for the cost of an upcoming special event?",
        options: [
          "The week before the event",
          "Early, so you can set aside money gradually over time",
          "After the event, by working extra",
        ],
        correctIndex: 1,
      },
      {
        question: "How do you calculate a weekly savings target for a specific event?",
        options: [
          "Divide the total estimated cost by the number of weeks until the event",
          "Save the full amount in the first week possible",
          "Estimate what feels comfortable and save that",
        ],
        correctIndex: 0,
      },
      {
        question: "Why should you add a buffer above your event cost estimate?",
        options: [
          "To impress others with how much you saved",
          "To protect against costs that end up higher than expected",
          "Buffers are required by banks for event savings",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bud-1214-10",
    title: "Simple Budgeting Tools You Can Use Now",
    ageGroup: "12-14",
    category: "Planning",
    summary: "Effective budgeting does not require special technology — the best tool is the one you will actually use consistently.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "smartphone",
    body: [
      "Budgeting tools range from a paper notebook to sophisticated apps — and the right tool is simply the one that fits your life and that you will actually use. The fanciest app in the world is useless if it sits unopened on your phone. A handwritten budget followed consistently is far more valuable.",
      "For beginners, a simple approach is a notes app or a notebook with three columns: income, savings, spending. Each week or month, fill in the numbers. This takes about two minutes and provides a clear picture of your financial position. Consistency is more important than complexity.",
      "As you become more comfortable, you might explore budgeting apps designed for teens, or a simple spreadsheet. Many banks also have built-in spending categorization in their apps. Whatever you choose, the goal is the same: to keep your budget current, accurate, and easy to reference so it actually guides your decisions.",
    ],
    quiz: [
      {
        question: "What makes a budgeting tool the right one for you?",
        options: [
          "Having the most features available",
          "Being one you will actually use consistently",
          "Being recommended by a financial professional",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a simple effective budgeting format for beginners?",
        options: [
          "A complex spreadsheet with many formulas",
          "A notes app or notebook with income, savings, and spending columns",
          "A detailed daily accounting of every minute of the day",
        ],
        correctIndex: 1,
      },
      {
        question: "What matters more than having a sophisticated budgeting tool?",
        options: [
          "The number of categories you track",
          "Consistent use of whatever tool you have chosen",
          "Using a tool that professionals also use",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Comparison Shopping (10) ---
  {
    id: "lib-cs-1214-01",
    title: "Why Comparing Prices Always Pays Off",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Taking a few minutes to compare prices before buying almost always results in spending less on the same item.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "percent",
    body: [
      "Retailers set prices strategically, and the same item can vary significantly from store to store or website to website. A quick comparison — checking two or three options before committing — often reveals a meaningfully lower price for the exact same product. This habit takes only a few minutes and can save real money.",
      "Over many purchases in a year, savings from comparison shopping add up significantly. If you save an average of five dollars per purchase by comparing prices and you make twenty purchases a year, that is one hundred dollars in savings — enough for a significant goal or experience.",
      "Comparison shopping also protects you from paying inflated prices due to convenience. The most convenient option — the first store you walk into, the first website that appears — is rarely the best deal. A few extra minutes of research is almost always worth the savings it generates.",
    ],
    quiz: [
      {
        question: "How much time does effective price comparison typically take?",
        options: [
          "Several hours of research",
          "Only a few minutes",
          "At least one full shopping trip",
        ],
        correctIndex: 1,
      },
      {
        question: "If you save $5 per purchase on 20 purchases per year, how much do you save annually?",
        options: ["$50", "$100", "$200"],
        correctIndex: 1,
      },
      {
        question: "What type of price is the convenience option — the first store or website you see — typically?",
        options: [
          "The lowest available price",
          "Not the best deal in most cases",
          "The price all stores charge for that item",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-02",
    title: "Checking Multiple Stores Before You Buy",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Visiting or checking two or three stores for a significant purchase is a simple habit that consistently saves money.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shopping-bag",
    body: [
      "For physical purchases, checking multiple stores does not require visiting each one in person. Many stores have apps or websites where you can check prices quickly before deciding where to go. A two-minute search on your phone before a shopping trip can easily tell you which local store has the best price.",
      "This habit is especially important for larger purchases — sporting equipment, electronics, clothing, and school supplies. On smaller purchases, the time cost of comparing may not be worth the potential saving. Use your judgment about when the comparison effort is proportional to the potential benefit.",
      "Beyond price, comparing stores also lets you consider other factors: return policies, customer service reputation, and whether the store carries what you need in stock. The best buying decision accounts for the full picture, not just the price.",
    ],
    quiz: [
      {
        question: "How can you check prices at multiple stores without visiting each one in person?",
        options: [
          "You cannot — you must visit in person",
          "Many stores have apps or websites where you can check prices",
          "Call each store and ask for their prices",
        ],
        correctIndex: 1,
      },
      {
        question: "For which types of purchases is comparison shopping most worthwhile?",
        options: [
          "Very small purchases like a piece of candy",
          "Larger purchases like electronics, equipment, or clothing",
          "Only purchases made on weekdays",
        ],
        correctIndex: 1,
      },
      {
        question: "Besides price, what other factors are worth comparing between stores?",
        options: [
          "Only the color of the store's logo",
          "Return policies, customer service, and stock availability",
          "The number of employees working that day",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-03",
    title: "Using the Internet to Find the Best Price",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Online price comparison is fast, easy, and almost always reveals better deals than the first price you see.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "globe",
    body: [
      "The internet makes price comparison faster and easier than ever. Searching for a product name plus the word 'price' or 'buy' on a search engine immediately shows results from multiple retailers. Price comparison websites aggregate prices from dozens of stores simultaneously, saving even more time.",
      "Browser extensions designed for price comparison can automatically show you the best current price for any product while you are shopping on a particular website. These tools work in the background and require no extra effort once installed — they alert you when a better price is available elsewhere.",
      "When shopping online, also check for coupon codes before completing a purchase. Searching for a store's name plus 'coupon code' frequently finds active discount codes that reduce the price further. This extra step takes thirty seconds and can save a meaningful percentage.",
    ],
    quiz: [
      {
        question: "What is a quick way to find multiple prices for an item online?",
        options: [
          "Search for the product name plus 'price' to see results from many retailers",
          "Visit only one trusted retailer",
          "Wait for email advertisements",
        ],
        correctIndex: 0,
      },
      {
        question: "What do browser price comparison extensions do?",
        options: [
          "Automatically purchase the cheapest option without asking you",
          "Alert you when a better price is available on another site",
          "Increase the speed of your internet connection",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you search for before completing an online purchase?",
        options: [
          "Reviews of the company's packaging",
          "A coupon code for the store to reduce the price further",
          "Whether the item is available in a different color",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-04",
    title: "Reading Reviews Before Spending Your Money",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Customer reviews provide real-world information about quality and value that advertising never will.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "book",
    body: [
      "Product advertising exists to persuade you to buy — it highlights benefits and hides drawbacks. Customer reviews do the opposite: real users share genuine experiences, including problems and disappointments. Reading reviews before purchasing gives you a much more accurate picture of what you are actually buying.",
      "When reading reviews, look for patterns rather than individual opinions. One negative review might reflect a single bad experience; dozens of negative reviews about the same specific issue is a clear warning sign. Look for reviews that mention how long people have owned the product, since durability is often revealed only over time.",
      "Be aware that some reviews are paid or incentivized by the seller. Signs of suspicious reviews include all five-star ratings with no specifics, reviews posted on the same day, and generic language. Focus on verified purchase reviews from people who describe specific details about their experience.",
    ],
    quiz: [
      {
        question: "What is the advantage of reading customer reviews over relying on product advertising?",
        options: [
          "Reviews are always written by experts",
          "Reviews provide genuine real-world experience including problems",
          "Reviews are required by law to be completely accurate",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you look for in reviews rather than individual opinions?",
        options: [
          "The most recent reviews only",
          "Patterns — multiple reviewers mentioning the same issue",
          "Reviews from people who live in your area",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a sign that reviews might be fake or incentivized?",
        options: [
          "Many detailed reviews describing specific pros and cons",
          "All five-star ratings with no specific details, posted on the same day",
          "Reviews mentioning both positive and negative experiences",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-05",
    title: "Understanding Unit Price at the Store",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Unit pricing reveals the true cost per item, portion, or ounce — making it the fairest way to compare products.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "layers",
    body: [
      "Retail shelves in grocery and supply stores typically display a unit price below the regular price — a small number showing the cost per ounce, per sheet, per serving, or per unit. This number is the most accurate basis for comparison between products of different sizes or quantities.",
      "For example, a 16-ounce bottle of shampoo for $8.00 costs 50 cents per ounce, while a 20-ounce bottle for $9.00 costs 45 cents per ounce. The larger bottle is actually the better deal even though it costs more in total — unit pricing reveals this clearly.",
      "Always check unit price when comparing products that come in different sizes or package counts. The bigger package is usually — but not always — the better unit price deal. Occasionally a store will price a smaller size better than a larger one, which unit pricing reveals immediately.",
    ],
    quiz: [
      {
        question: "What does unit price show?",
        options: [
          "The total price of all units in the store",
          "The cost per ounce, sheet, serving, or unit for accurate comparison",
          "The price discount from the original retail price",
        ],
        correctIndex: 1,
      },
      {
        question: "If a 16-oz bottle costs $8 and a 20-oz bottle costs $9, which is the better unit price deal?",
        options: [
          "The 16-oz bottle because it costs less in total",
          "The 20-oz bottle because its cost per ounce is lower",
          "They are the same value per ounce",
        ],
        correctIndex: 1,
      },
      {
        question: "Is the bigger package always the better unit price deal?",
        options: [
          "Yes, always — bigger packages are always cheaper per unit",
          "No — stores sometimes price smaller sizes better, which unit pricing reveals",
          "Only if the packaging is the same material",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-06",
    title: "Store Brands vs Name Brands: The Real Difference",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Store brand products are often made by the same manufacturers as name brands but sold at significantly lower prices.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "award",
    body: [
      "Store brand products — also called generic or private label products — are items sold under the store's own label rather than a famous brand name. For many categories, particularly food, cleaning supplies, and basic personal care items, store brands are manufactured to the same quality standards as name brands — sometimes by the same factories.",
      "The price difference between name brand and store brand items can be significant — often 20% to 40% less. For basic items where quality is consistent and brand identity does not matter, choosing the store brand is simply smart spending. You get the same product for meaningfully less money.",
      "The areas where name brands sometimes justify their higher price are items where quality genuinely varies — tools, shoes, and specific electronics. For commodities like pasta, batteries, pain reliever, and paper products, store brands almost always perform comparably and should be your default choice.",
    ],
    quiz: [
      {
        question: "What are store brand products?",
        options: [
          "Products made in lower-quality factories overseas",
          "Items sold under the store's own label, often from the same manufacturers as name brands",
          "Used or returned items resold by stores",
        ],
        correctIndex: 1,
      },
      {
        question: "How much cheaper are store brand items compared to name brands, typically?",
        options: [
          "About 5% cheaper",
          "Often 20% to 40% less",
          "Exactly the same price",
        ],
        correctIndex: 1,
      },
      {
        question: "For which types of products do store brands almost always perform comparably to name brands?",
        options: [
          "Complex electronics and power tools",
          "Commodities like pasta, batteries, and paper products",
          "Luxury fashion and designer clothing",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-07",
    title: "Comparing Quality, Not Just Price",
    ageGroup: "12-14",
    category: "Habits",
    summary: "The smartest purchases balance price and quality — paying attention to both leads to decisions you rarely regret.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "star",
    body: [
      "Effective comparison shopping is not just about finding the lowest price — it is about finding the best value, which means the right balance of price and quality for your specific situation. A cheap item that breaks immediately is a worse deal than a moderately priced item that lasts years.",
      "To evaluate quality before buying, look at material descriptions, read reviews about durability, and check if a brand or product has a reputation for reliability. For things you use daily and put under physical stress — shoes, backpacks, headphones — quality often justifies a moderate price premium.",
      "A useful mental framework is to consider the 'cost per use' of an item: divide the price by the estimated number of times you will use it. A $60 backpack used 200 times per year for three years costs 10 cents per use. A $15 backpack replaced every three months costs 8 cents per use but produces far more waste. Quality often wins when viewed over the full ownership period.",
    ],
    quiz: [
      {
        question: "What does finding the best value mean in comparison shopping?",
        options: [
          "Finding the lowest absolute price",
          "Finding the right balance of price and quality for your situation",
          "Always choosing the most expensive option",
        ],
        correctIndex: 1,
      },
      {
        question: "For which type of items does quality most justify a higher price?",
        options: [
          "Single-use items and disposable products",
          "Items used daily under physical stress like backpacks and shoes",
          "Decorative items used for display only",
        ],
        correctIndex: 1,
      },
      {
        question: "What does 'cost per use' help you understand?",
        options: [
          "How many times you can return an item",
          "The real cost of a purchase spread over its useful life",
          "The tax you owe on expensive items",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-08",
    title: "Seasonal Sales: Knowing When to Wait",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Many purchases can be planned around predictable seasonal sales, resulting in significant savings.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "clock",
    body: [
      "Retail prices follow predictable seasonal patterns. Clothing goes on sale at the end of each season when stores need to clear inventory for the next season. Electronics often reach their lowest prices around major shopping events and after new models are released. School supplies are discounted before and at the start of the school year.",
      "If you are not in immediate need of something, waiting for the right seasonal window can save you 30% to 70% on the same item. The discipline of buying off-season and planning purchases around sale periods is a habit that experienced shoppers practice consistently.",
      "To use this strategy, maintain a want list with timing notes. Mark items that are likely to go on sale seasonally and wait for those windows rather than buying at full price out of impatience. The savings are real and predictable.",
    ],
    quiz: [
      {
        question: "When do clothing prices typically go on sale?",
        options: [
          "Only on major holidays",
          "At the end of each season when stores clear inventory",
          "Clothing prices never go on significant sale",
        ],
        correctIndex: 1,
      },
      {
        question: "How much can you save by waiting for seasonal sale windows?",
        options: [
          "Only 1% to 5%",
          "30% to 70% on the same item",
          "Seasonal sales are a myth created by advertisers",
        ],
        correctIndex: 1,
      },
      {
        question: "What habit helps you take advantage of seasonal sales?",
        options: [
          "Buying everything immediately at full price",
          "Maintaining a want list with timing notes for sale-likely items",
          "Only shopping once per year",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-09",
    title: "Gift Cards: Are They Really a Good Deal?",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Gift cards can be useful tools or poor value depending on how and where you use them.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "gift",
    body: [
      "Gift cards are prepaid cards loaded with a specific dollar amount for a particular retailer or restaurant. They are one of the most popular gifts, and they can be genuinely useful if you regularly shop at that store. However, they also come with potential downsides worth understanding.",
      "The main risk with gift cards is not using the full value. Research shows that a significant portion of gift card value goes unused every year — people receive a $25 card, spend $20, and then lose or forget the remaining $5. Some cards also expire or charge inactivity fees over time, further eroding their value.",
      "When receiving a gift card, use it intentionally and soon — do not let it sit forgotten. When buying a gift card for someone else, choose a store you are confident they frequent. And never buy gift cards from unofficial sources — scammers frequently sell fake or already-used gift cards to unsuspecting buyers.",
    ],
    quiz: [
      {
        question: "What is the main risk associated with gift cards?",
        options: [
          "They expire immediately after purchase",
          "A significant portion of gift card value goes unused by recipients",
          "Gift cards charge 20% more than regular prices",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do when you receive a gift card?",
        options: [
          "Save it for years until you find the perfect purchase",
          "Use it intentionally and soon to capture the full value",
          "Trade it to a friend for cash at a discount",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you never buy gift cards from unofficial sources?",
        options: [
          "They are more expensive than buying directly from the store",
          "Scammers frequently sell fake or already-used gift cards",
          "Unofficial sources only sell expired cards",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cs-1214-10",
    title: "Is the Cheaper Option Always Better?",
    ageGroup: "12-14",
    category: "Habits",
    summary: "The cheapest price is not always the best value — smart shoppers know when paying more is the right decision.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "compass",
    body: [
      "A common misconception is that the goal of smart shopping is always to pay as little as possible. In reality, the cheapest option is sometimes — but not always — the best choice. For many purchases, paying slightly more for quality, durability, or reliability is genuinely the smarter financial decision.",
      "Consider a pair of athletic shoes: the cheapest pair might feel uncomfortable, wear out in two months, and need replacing frequently. A moderately priced quality pair might last two years and feel much better to wear. Over time, the 'more expensive' pair is actually significantly cheaper because it does not need constant replacement.",
      "The skill is knowing when cheapest is actually best (commodities, short-use items) and when it is a false economy (daily-use items, things requiring performance or durability). Developing this judgment — rather than defaulting to either cheapest or most expensive — is what characterizes a truly smart shopper.",
    ],
    quiz: [
      {
        question: "What is a 'false economy' when shopping?",
        options: [
          "Paying too much for a luxury item",
          "Choosing a cheap option that ends up costing more due to early replacement",
          "Buying items on sale that you did not need",
        ],
        correctIndex: 1,
      },
      {
        question: "When is buying the cheapest option genuinely the best decision?",
        options: [
          "For daily-use items requiring durability",
          "For commodities and short-use items where quality is consistent",
          "For any item costing over twenty dollars",
        ],
        correctIndex: 1,
      },
      {
        question: "What characterizes a truly smart shopper?",
        options: [
          "Always choosing the cheapest option regardless of quality",
          "Always choosing the most expensive for maximum quality",
          "Knowing when cheapest is best and when it is a false economy",
        ],
        correctIndex: 2,
      },
    ],
  },

  // --- Money and Friends (10) ---
  {
    id: "lib-mf-1214-01",
    title: "When Friends Want You to Spend",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Social spending pressure is real, but you can enjoy your friendships without overspending your budget.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "users",
    body: [
      "Social situations create some of the strongest spending pressure young people experience. When a group wants to go to a restaurant, see a movie, or visit an amusement park, the implicit pressure to participate — even if it was not in your plan — can be difficult to resist. Understanding this dynamic gives you more control over your financial choices.",
      "You do not have to say no to every group activity — but you can set a limit on how much you spend per outing and stick to it regardless of what others spend. Ordering water instead of a drink, sharing an appetizer, or participating in part of an activity are all ways to join in while spending less.",
      "True friends respect that not everyone has the same financial situation or the same priorities. A good group will find ways to include you even when budgets vary. If a friendship requires you to constantly overspend to fit in, that is worth reflecting on.",
    ],
    quiz: [
      {
        question: "What creates social spending pressure in friend groups?",
        options: [
          "Friends who want to help you learn financial habits",
          "The implicit expectation to participate in group activities regardless of cost",
          "Stores that offer discounts only to groups",
        ],
        correctIndex: 1,
      },
      {
        question: "What is one way to participate in a group outing while spending less?",
        options: [
          "Skip the activity entirely every time",
          "Make a smaller purchase within the activity rather than the full experience",
          "Ask friends to pay for you until you can repay them",
        ],
        correctIndex: 1,
      },
      {
        question: "What does it suggest if a friendship requires constantly overspending to belong?",
        options: [
          "You need to earn more money",
          "The friendship dynamic may be worth reflecting on",
          "Group activities are simply too expensive for young people",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-02",
    title: "Lending Money to Friends: The Risks",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Lending money to friends is risky — knowing the real risks helps you make a decision you will be comfortable with.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "shield",
    body: [
      "A friend asks to borrow money and promises to pay it back soon. This scenario happens frequently, and it comes with real financial and social risks worth understanding before you decide. The financial risk is that you may not get the money back — even with the best intentions, friends sometimes forget or simply cannot repay.",
      "The social risk is that an unpaid debt can create tension or awkwardness in a friendship. Once money is involved, the relationship dynamic changes — follow-ups about repayment can feel uncomfortable for both parties, and resentment can build if the money is not returned.",
      "A practical approach: only lend an amount you would be comfortable gifting if it is never returned. If the amount is too large for that standard, it is reasonable to decline with a simple 'I do not have it to lend right now.' This protects both your money and your friendship.",
    ],
    quiz: [
      {
        question: "What is the financial risk of lending money to a friend?",
        options: [
          "You will be charged interest by the friend",
          "The money may not be repaid even with good intentions",
          "The friend will spend the money on wants you disapprove of",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the social risk of lending money to a friend?",
        options: [
          "The friend will become wealthier than you",
          "Unpaid debt can create tension and awkwardness in the friendship",
          "Other friends will find out and want to borrow money too",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a practical rule for deciding how much to lend a friend?",
        options: [
          "Only lend an amount you would be comfortable giving away as a gift if needed",
          "Always lend whatever they ask, since friends repay eventually",
          "Lend only in amounts under one dollar",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "lib-mf-1214-03",
    title: "Splitting Costs Fairly in a Group",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Group activities require clear communication about costs to prevent misunderstandings and hurt feelings.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "pie-chart",
    body: [
      "When groups of friends share costs — splitting food, dividing a shared gift, or covering a group activity — fairness and clarity are essential. Ambiguity about who owes what leads to confusion, resentment, and awkward conversations that strain friendships. Clear communication before the expense prevents all of this.",
      "Before a group expense, establish how costs will be divided. Equal splits are simple and usually fair when everyone is participating similarly. If people's portions differ significantly — some order more than others, some participate in only part of an activity — a more proportional split may be fairer.",
      "When someone cannot easily pay their share, it is kinder for the group to choose a more affordable option together rather than having one person excluded or unable to participate. Group activities work best when the cost level matches what everyone can genuinely afford.",
    ],
    quiz: [
      {
        question: "When is the best time to establish how group costs will be divided?",
        options: [
          "After the activity when the bill arrives",
          "Before the expense to prevent confusion and awkwardness",
          "Only when someone complains about the split",
        ],
        correctIndex: 1,
      },
      {
        question: "When might a proportional split be fairer than an equal split?",
        options: [
          "When all group members participate equally",
          "When people's portions differ significantly from each other",
          "When the total cost is under ten dollars",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the kindest approach when someone in a group cannot afford their share?",
        options: [
          "Exclude them from the activity",
          "Have them owe the group money indefinitely",
          "Choose a more affordable option that works for everyone",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-mf-1214-04",
    title: "Handling Gift Pressure on Birthdays",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Birthday gifts are meaningful but do not need to be expensive — thoughtful always beats costly.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "gift",
    body: [
      "When a friend's birthday approaches, the pressure to buy a gift that is 'good enough' can be stressful — especially when you see others planning expensive presents. But the purpose of a birthday gift is to show appreciation for a friend, not to prove financial generosity. Thoughtful always matters more than expensive.",
      "Setting a personal birthday gift budget — a specific dollar amount you are comfortable spending on gifts — protects your finances while still allowing you to participate in celebrations. Communicate this limit to yourself, not necessarily to others. A heartfelt card with a $10 gift is often remembered more fondly than an expensive item chosen thoughtlessly.",
      "Homemade gifts, experiences shared together, or contributions to a group gift are all meaningful options that allow thoughtful giving without breaking your budget. The best gifts reflect knowledge of the person, not the size of your wallet.",
    ],
    quiz: [
      {
        question: "What is the true purpose of a birthday gift?",
        options: [
          "To prove your financial generosity",
          "To show appreciation for a friend",
          "To match what others are spending on the gift",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the benefit of setting a personal birthday gift budget?",
        options: [
          "It means you never have to buy gifts",
          "It protects your finances while allowing you to participate in celebrations",
          "It tells your friends how much money you have",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes a gift memorable and valued?",
        options: [
          "Being the most expensive gift at the party",
          "Reflecting genuine knowledge and thoughtfulness about the person",
          "Being purchased from the most prestigious store",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-05",
    title: "Budgeting for Group Activities",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Planning for social spending in advance keeps your friendships enjoyable and your budget intact.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "compass",
    body: [
      "Social activities are an important part of a healthy life, and they should have a dedicated place in your budget — not as an afterthought but as a planned category. When you allocate a specific amount for social activities each week or month, you can participate without guilt or financial stress.",
      "Before a group outing, look up the likely costs: a movie ticket plus a snack, a meal at a restaurant, or the entry fee for an activity. Having this information in advance allows you to decide whether you can comfortably afford it within your social budget. If not, you can suggest a less expensive alternative or plan for the activity in a future week.",
      "Keeping a running tally of your social spending during a week or month helps you see how much is left in that budget category before making plans. This simple awareness prevents you from committing to more activities than your budget can support.",
    ],
    quiz: [
      {
        question: "Why should social spending have a dedicated category in your budget?",
        options: [
          "So you can spend unlimited amounts on friends",
          "So you can participate in social activities without guilt or stress",
          "Social spending should not be included in a budget",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do before committing to a group outing?",
        options: [
          "Wait and see how expensive it turns out to be",
          "Look up the likely costs to see if they fit within your social budget",
          "Ask someone else to pay for you",
        ],
        correctIndex: 1,
      },
      {
        question: "What does keeping a running tally of social spending help you do?",
        options: [
          "See exactly what friends are spending",
          "Know how much social budget remains before making more plans",
          "Earn extra income from social activities",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-06",
    title: "How to Say You Cannot Afford Something",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Being honest about your budget is a sign of maturity — and most real friends respond with respect.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "heart",
    body: [
      "One of the most uncomfortable money moments is when friends make plans you cannot afford. The temptation is to overspend to avoid the awkwardness of saying no — which leads to financial stress, resentment, and budget problems. Learning to be honest about your budget in a simple, matter-of-fact way eliminates this cycle.",
      "You do not owe anyone a detailed explanation of your finances. A brief, confident statement is all that is needed: 'That is outside my budget right now' or 'I cannot make that work this week' is sufficient. You do not need to apologize or over-explain. Confidence in saying this often makes others more comfortable, not less.",
      "Real friends will either accept your response without making it awkward, suggest a more affordable alternative, or offer to cover you occasionally (and you can reciprocate when your budget allows). Friendships that cannot withstand an honest conversation about money are not as solid as they appear.",
    ],
    quiz: [
      {
        question: "Why do people sometimes overspend to avoid saying they cannot afford something?",
        options: [
          "Because they genuinely always have enough money",
          "To avoid the awkwardness of declining a group plan",
          "Because they are required to participate in all activities",
        ],
        correctIndex: 1,
      },
      {
        question: "What is an example of a confident, brief response when you cannot afford something?",
        options: [
          "Giving a detailed explanation of your budget to everyone present",
          "Saying 'That is outside my budget right now'",
          "Borrowing money to participate anyway",
        ],
        correctIndex: 1,
      },
      {
        question: "How do real friends typically respond when you are honest about your budget?",
        options: [
          "They end the friendship immediately",
          "They accept it, suggest alternatives, or find ways to include you",
          "They demand you explain every detail of your finances",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-07",
    title: "Keeping Money and Friendships Healthy",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Clear expectations and honest communication prevent money from becoming a source of tension in friendships.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "star",
    body: [
      "Money issues are among the most common sources of tension in relationships of all kinds — including friendships. Unclear expectations, unspoken assumptions, and imbalances in who spends what can quietly create resentment that damages otherwise good friendships. Getting ahead of these issues with clear, kind communication prevents most problems.",
      "A few simple habits help keep money from becoming an issue: be clear about splitting costs before sharing an expense, not after; keep lending small or not at all; respect when friends cannot afford something without making it awkward; and choose group activities that work for everyone's budget level.",
      "The healthiest friend groups talk openly about cost expectations without embarrassment. This creates an environment where no one feels pressured to overspend and no one feels excluded for having less. That kind of financial respect is a hallmark of mature, lasting friendships.",
    ],
    quiz: [
      {
        question: "Why does money sometimes become a source of tension in friendships?",
        options: [
          "Because friends always want to be wealthier than each other",
          "Because unclear expectations and unspoken assumptions build resentment",
          "Because money discussions are illegal in social settings",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you clarify how costs will be split in a shared expense?",
        options: [
          "After the expense when the bill arrives",
          "Before the shared expense, not after",
          "Only if the total is over fifty dollars",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a hallmark of healthy friend groups around money?",
        options: [
          "Everyone spends exactly the same amount on all activities",
          "Talking openly about cost expectations without embarrassment",
          "Having one person in the group manage everyone's finances",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-08",
    title: "When a Friend Does Not Pay You Back",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Handling an unpaid debt from a friend requires both financial clarity and social sensitivity.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "clock",
    body: [
      "If a friend borrowed money and has not paid it back within the agreed timeframe, a gentle reminder is reasonable. A simple, private message — 'Hey, I know you were going to pay me back the five dollars from last week when you get a chance' — is not aggressive. It is a normal, healthy communication about a financial commitment.",
      "If the friend acknowledges the debt but continues not to repay it, you have a few options: let it go and treat it as a lesson about lending, suggest a specific way they can repay you, or be more assertive if the amount is significant. The right approach depends on the amount, the friendship, and your own comfort level.",
      "Regardless of the outcome, use the experience to refine your future approach to lending. Lending only amounts you could afford to gift, or declining to lend altogether, prevents this situation from arising. The friendship is usually more valuable than the money.",
    ],
    quiz: [
      {
        question: "Is it reasonable to send a friend a gentle reminder about an unpaid debt?",
        options: [
          "No — asking for repayment is always rude",
          "Yes — a calm, private reminder is a normal communication about a financial commitment",
          "Only if the amount is over fifty dollars",
        ],
        correctIndex: 1,
      },
      {
        question: "If a friend continues not to repay after a reminder, what is one option?",
        options: [
          "Tell all mutual friends about the unpaid debt",
          "Let it go and treat it as a lesson about lending",
          "Demand immediate repayment with interest",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the most important lesson from an experience of not being repaid?",
        options: [
          "Never trust any friends again",
          "Refine your future approach to lending to prevent this situation",
          "Always lend larger amounts to build stronger obligations",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-09",
    title: "Treating Friends vs Being Treated",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Occasionally treating a friend is generous and kind — understanding the healthy limits keeps it sustainable.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "award",
    body: [
      "Treating a friend — paying for their coffee, covering their movie ticket, buying a birthday meal — is a genuine act of generosity that strengthens relationships. When done occasionally and within your budget, it is a meaningful way to show care. Problems arise when treating becomes expected, one-sided, or habitual in ways that strain your finances.",
      "If you regularly treat friends but they rarely or never reciprocate, an imbalance has developed. This is worth noticing, not necessarily with anger but with awareness. Healthy giving in any relationship flows in both directions over time — not necessarily in equal measure for every outing, but generally balanced.",
      "When someone treats you, a genuine 'thank you' and an intention to reciprocate when you are able is the right response. You do not need to match the exact amount immediately, but acknowledging the gesture and returning it in kind when circumstances allow keeps the relationship equitable and comfortable for both people.",
    ],
    quiz: [
      {
        question: "When does treating a friend become a financial problem?",
        options: [
          "Any time you pay for a friend",
          "When it becomes expected, one-sided, or habitual in ways that strain your finances",
          "Only when you cannot get repayment in writing",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a sign that treating has become unbalanced in a friendship?",
        options: [
          "You enjoy spending money on your friend",
          "You regularly treat but the friend rarely or never reciprocates",
          "You treat on birthdays but not on regular occasions",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the right response when a friend treats you?",
        options: [
          "Immediately repay the exact amount in cash",
          "A genuine thank you and intention to reciprocate when able",
          "Assume you never need to reciprocate",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-mf-1214-10",
    title: "Comparing Your Finances to Others",
    ageGroup: "12-14",
    category: "Habits",
    summary: "Comparing your financial situation to friends' is natural but rarely gives you useful or accurate information.",
    durationMin: 3,
    rewardCents: 75,
    iconName: "trending-up",
    body: [
      "It is natural to notice what others have — the shoes someone is wearing, the phone a friend uses, the family trip someone went on — and to compare it to your own situation. This comparison, especially in a social setting where possessions are visible, can trigger feelings of inadequacy or the pressure to keep up financially.",
      "What you see on the surface rarely tells the complete story. The person who always has the newest items might be spending beyond their means, relying on parents for everything, or accumulating debt they will struggle with later. What appears to be financial comfort is often something else entirely.",
      "The only comparison worth making is to your own goals and progress. Are you saving more than last month? Are you closer to your goal? Are you making choices you will be proud of? These questions lead to genuine financial growth. Comparing yourself to others mostly leads to spending you regret.",
    ],
    quiz: [
      {
        question: "Why does what you see others having rarely tell the complete financial story?",
        options: [
          "Because items always look better in person than online",
          "Because visible possessions may come from debt, parental support, or overspending",
          "Because only wealthy people buy expensive items",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the only useful comparison to make regarding your finances?",
        options: [
          "Comparing your possessions to your friends' possessions",
          "Comparing your situation to people wealthier than you for inspiration",
          "Comparing your progress to your own goals over time",
        ],
        correctIndex: 2,
      },
      {
        question: "What does comparing your finances to others mostly lead to?",
        options: [
          "Better financial decisions and motivation",
          "Spending you regret and unnecessary financial pressure",
          "A deeper understanding of others' financial situations",
        ],
        correctIndex: 1,
      },
    ],
  },

  // ==========================================================
  // AGE GROUP: 14–16
  // ==========================================================

  // --- Budgeting Skills (10) ---
  {
    id: "lib-busk-1416-01",
    title: "Building a Real Monthly Budget",
    ageGroup: "14-16",
    category: "Planning",
    summary: "A monthly budget is the foundation of financial control — it shows you exactly where your money is going and why.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "pie-chart",
    body: [
      "A monthly budget is the most practical tool for managing real money. At this stage, you may have income from part-time work, allowance, or occasional jobs — and a monthly budget makes this income work as hard as possible for you. Start by listing every income source and totaling them. Then list every expected expense and savings goal.",
      "Categories in a monthly budget might include: savings (always first), social activities, transportation, food and snacks, subscriptions, clothing, and personal care. Every dollar should belong to a category. When the total of your categories equals your total income, the budget balances.",
      "The first month you build a real budget is the hardest — you will encounter expenses you forgot to list and categories that need adjustment. Expect this and view it as data rather than failure. By the second and third month, your budget will be much more accurate and far more useful.",
    ],
    quiz: [
      {
        question: "What is the first item that should be placed in a monthly budget?",
        options: [
          "Entertainment and social activities",
          "Savings — before any spending categories",
          "Transportation costs",
        ],
        correctIndex: 1,
      },
      {
        question: "What does it mean when a budget 'balances'?",
        options: [
          "You have exactly zero dollars in savings",
          "Every dollar of income belongs to a category and the totals match",
          "You spent the same amount every week",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you expect in your first month of budgeting?",
        options: [
          "A perfect budget that needs no adjustment",
          "Expenses you forgot and categories needing adjustment — that is normal",
          "Immediately saving twice as much as before",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-02",
    title: "Fixed vs Variable Expenses",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Understanding which expenses are fixed and which vary each month makes budgeting much more accurate.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "layers",
    body: [
      "Fixed expenses are costs that stay the same each month — a monthly subscription, a regular class fee, or a regular contribution. Because they are predictable, they are easy to budget for. Variable expenses, by contrast, change from month to month — food costs, social activities, clothing, and transportation can all vary significantly.",
      "Most budget stress comes from variable expenses being higher than expected. The key to managing them is tracking them for two or three months to find your actual average, then budgeting for slightly above that average to create a small buffer. Under-estimating variable expenses is the most common budgeting mistake.",
      "A useful approach is to review your variable expense categories at the end of each month and compare actual spending to budgeted amounts. Categories that consistently exceed budget signal either a need to increase the budget or a need to change spending behavior in that area.",
    ],
    quiz: [
      {
        question: "What makes fixed expenses easier to budget for than variable expenses?",
        options: [
          "Fixed expenses are always smaller amounts",
          "Fixed expenses are predictable and stay the same each month",
          "Fixed expenses do not need to be included in a budget",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the most common budgeting mistake related to variable expenses?",
        options: [
          "Overestimating variable expenses significantly",
          "Under-estimating variable expenses",
          "Treating variable expenses as fixed",
        ],
        correctIndex: 1,
      },
      {
        question: "What does it mean when a budget category consistently exceeds your budgeted amount?",
        options: [
          "That category should be eliminated entirely",
          "You need to either increase the budget or change spending in that area",
          "Your income needs to increase immediately",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-03",
    title: "The 50/30/20 Budgeting Rule",
    ageGroup: "14-16",
    category: "Planning",
    summary: "The 50/30/20 rule is a simple, flexible budgeting framework used by millions of people as a starting point.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "percent",
    body: [
      "The 50/30/20 rule divides your after-tax income into three broad categories: 50% for needs, 30% for wants, and 20% for savings and debt repayment. This framework is popular because it is simple enough to remember and apply without complex spreadsheets, yet effective enough to guide most people toward financial balance.",
      "For a teenager, 'needs' might include transportation, required school items, and personal care. 'Wants' cover social activities, entertainment, clothing beyond the basics, and anything enjoyable but optional. 'Savings' goes directly into a savings account or toward a specific goal.",
      "The 50/30/20 rule is a guideline, not a strict rule. If your savings goal is aggressive, you might shift to 50/20/30 — more to savings, less to wants. If your needs are particularly high (for example, if you contribute to household expenses), adjust accordingly. The framework is a starting point to customize, not a rigid constraint.",
    ],
    quiz: [
      {
        question: "In the 50/30/20 rule, what does the 20% represent?",
        options: [
          "Needs like transportation and food",
          "Wants like entertainment and clothing",
          "Savings and debt repayment",
        ],
        correctIndex: 2,
      },
      {
        question: "What category does a school trip or a restaurant meal fall into under the 50/30/20 rule?",
        options: [
          "Needs — 50%",
          "Wants — 30%",
          "Savings — 20%",
        ],
        correctIndex: 1,
      },
      {
        question: "How should you treat the 50/30/20 rule?",
        options: [
          "As a rigid rule that cannot change under any circumstances",
          "As a starting point to customize based on your actual situation",
          "As a rule only for adults with full-time jobs",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-04",
    title: "Using a Budgeting App That Actually Works",
    ageGroup: "14-16",
    category: "Planning",
    summary: "The best budgeting app is the one you will open consistently — a simple approach beats a complex one you abandon.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "smartphone",
    body: [
      "Dozens of budgeting apps exist, ranging from simple expense trackers to comprehensive financial management platforms. The right app for you depends on one thing: will you actually use it? A highly rated app that you find confusing or time-consuming is worse than a simple notes app you check every day.",
      "For teenagers, simple expense trackers that allow you to log purchases by category — food, transport, entertainment, savings — are usually more effective than apps designed for complex adult finances like mortgages and investments. Look for apps that provide a clear visual of how much remains in each category.",
      "Whatever app you choose, commit to using it for at least 30 days before evaluating whether it is working. Like any habit, budgeting with an app takes a few weeks to become natural. After 30 days, you will have real data about your spending patterns and a clear sense of whether the app is the right tool for your style.",
    ],
    quiz: [
      {
        question: "What determines whether a budgeting app is the right one for you?",
        options: [
          "How many features it has",
          "Whether you will actually use it consistently",
          "Whether it was recommended by a financial expert",
        ],
        correctIndex: 1,
      },
      {
        question: "What type of budgeting app generally works best for teenagers?",
        options: [
          "Complex apps designed for mortgages and investments",
          "Simple expense trackers organized by spending categories",
          "Apps that automatically invest your money",
        ],
        correctIndex: 1,
      },
      {
        question: "How long should you commit to using a budgeting app before evaluating it?",
        options: [
          "At least 3 days to get a sense of whether you like it",
          "At least 30 days to have real spending data and form a habit",
          "At least 6 months before making any judgment",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-05",
    title: "Budgeting for School Expenses",
    ageGroup: "14-16",
    category: "Planning",
    summary: "School-related costs are often larger and more variable than expected — planning for them prevents budget disruption.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "book",
    body: [
      "School costs beyond tuition can be surprisingly significant: supplies, activity fees, field trips, sports fees, club dues, test prep materials, yearbooks, and prom-related expenses all add up over a school year. Many of these costs are predictable with a little research and planning — making them budget-friendly if you prepare.",
      "At the start of each school term, list every known school expense for the coming months and estimate the cost of each. Total them and divide by the number of weeks in the term to find your weekly school expense budget. Setting this aside each week ensures you are never caught off guard by a school bill.",
      "Build a small buffer into your school expense budget for unexpected costs — a sudden requirement for a specific supply, a last-minute class trip, or a materials fee you did not anticipate. A buffer of 15-20% above your estimates covers most surprises without requiring emergency budget adjustments.",
    ],
    quiz: [
      {
        question: "What types of costs make up school expenses beyond tuition?",
        options: [
          "Only textbooks and pens",
          "Supplies, fees, trips, clubs, test prep, and event-related costs",
          "Only sports equipment if you play a school sport",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you calculate a weekly school expense budget?",
        options: [
          "Estimate the total for the term and divide by the number of weeks",
          "Spend whatever feels right each week",
          "Ask a parent to cover all school expenses",
        ],
        correctIndex: 0,
      },
      {
        question: "Why should you build a buffer into your school expense budget?",
        options: [
          "To have extra money to spend on wants",
          "To cover unexpected school costs without disrupting your whole budget",
          "Buffers are required by school policy",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-06",
    title: "Budgeting for Social Events and Outings",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Social life has real costs — building them into your budget lets you enjoy events without financial stress.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "users",
    body: [
      "High school social life includes events that come with meaningful costs: school dances, sports game tickets, concerts, birthday dinners, and weekend outings with friends. These events are valuable and worth participating in — but only if you can afford them without derailing your savings or other financial commitments.",
      "Create a monthly social budget category and stick to it. Research the cost of upcoming events early so you can either fit them into your existing social budget or save extra in advance. This prevents the pattern of saying yes impulsively and then scrambling financially.",
      "When a specific event — like a school dance or a concert — is particularly important to you, treat it as a short-term savings goal rather than an ongoing social expense. Put a specific amount aside each week leading up to it. This approach covers meaningful one-time events without blowing your monthly social budget.",
    ],
    quiz: [
      {
        question: "How should you handle an especially important event like a school dance?",
        options: [
          "Ignore the cost and deal with it later",
          "Treat it as a short-term savings goal and set aside specific amounts leading up to it",
          "Only attend if it is completely free",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you research the cost of an upcoming social event?",
        options: [
          "The night before the event",
          "Early, so you can either fit it in your budget or save in advance",
          "After the event when you see the final total",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is a dedicated monthly social budget category important?",
        options: [
          "It gives you permission to spend unlimited amounts on friends",
          "It lets you enjoy social events without derailing savings or other commitments",
          "Social budgets automatically earn interest at banks",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-07",
    title: "When Your Budget Does Not Balance",
    ageGroup: "14-16",
    category: "Planning",
    summary: "A budget that does not balance reveals a gap between income and planned spending that must be resolved.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "tool",
    body: [
      "If you add up all your planned expenses and savings and the total exceeds your income, your budget does not balance. This is a mathematical signal that your current spending plan is not sustainable. It must be corrected before it becomes a financial problem.",
      "To balance a budget, you have two options: increase income or reduce expenses. Increasing income might mean taking on more hours at a part-time job or finding an additional earning opportunity. Reducing expenses means identifying categories where you can realistically spend less.",
      "When cutting expenses, start with wants categories rather than needs or savings. Reducing social spending, entertainment, or clothing is typically more flexible than cutting necessities. And protecting your savings category even when budgets are tight is essential — removing it eliminates your financial safety net.",
    ],
    quiz: [
      {
        question: "What does it mean when your budget does not balance?",
        options: [
          "You have extra money at the end of the month",
          "Your planned expenses and savings exceed your income",
          "You forgot to include some income in your calculations",
        ],
        correctIndex: 1,
      },
      {
        question: "What are the two ways to fix a budget that does not balance?",
        options: [
          "Ignore it and hope income increases naturally",
          "Increase income or reduce expenses",
          "Remove the savings category temporarily",
        ],
        correctIndex: 1,
      },
      {
        question: "Which budget categories should you cut first when reducing expenses?",
        options: [
          "Savings — it can be rebuilt later",
          "Needs like food and transportation",
          "Wants like social activities and entertainment",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-busk-1416-08",
    title: "Adjusting Your Budget for Irregular Income",
    ageGroup: "14-16",
    category: "Planning",
    summary: "When your income varies from week to week, a conservative base budget protects you during low-income periods.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "trending-up",
    body: [
      "Many teenagers have income that varies — hours at a part-time job fluctuate, occasional jobs come and go, and gift money arrives unpredictably. Building a budget on your highest possible income is a mistake; it creates a plan that cannot be sustained during lower-income weeks.",
      "Instead, build your base budget on your minimum reliable income — the lowest amount you can realistically expect in a typical week or month. This ensures your essential commitments can always be met. Any income above the base becomes a bonus that you can direct toward savings acceleration or additional wants.",
      "Treating above-average income as a bonus rather than expected income is a financially conservative habit that keeps you stable during slow periods. It also means that when income is high, you make intentional choices about the extra — rather than letting it drift into unplanned spending.",
    ],
    quiz: [
      {
        question: "Why should you build a budget on your minimum reliable income rather than your maximum?",
        options: [
          "Minimum income is easier to calculate",
          "A budget based on maximum income cannot be sustained during lower-earning periods",
          "Banks require budgets to be based on minimum income",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do with income that exceeds your base budget?",
        options: [
          "Spend it immediately since it was not expected",
          "Treat it as a bonus and direct it intentionally toward savings or goals",
          "Return it to whoever paid you",
        ],
        correctIndex: 1,
      },
      {
        question: "What does treating above-average income as a bonus protect you from?",
        options: [
          "Earning too much and owing taxes",
          "Financial instability during periods of lower income",
          "Having to budget at all",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-09",
    title: "Managing Streaming and Subscription Costs",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Subscriptions feel small individually but add up to a surprising total — regular audits keep them under control.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "star",
    body: [
      "Streaming services, gaming subscriptions, music platforms, cloud storage, and other recurring services are among the most common sources of overlooked spending. Each one feels small — $10 here, $15 there — but three or four subscriptions add up to $30–$60 per month or more. Over a year, that is hundreds of dollars.",
      "Conduct a subscription audit every three months: list every recurring payment you are enrolled in and ask, for each one, whether you have actively used it in the past month and whether the value it provides justifies its cost. Cancel anything that does not meet both criteria.",
      "Also look for opportunities to share subscriptions with family members when plans allow it, which immediately cuts per-person costs. And be wary of free trials — they are designed to convert to paid subscriptions automatically. Mark the trial end date on your calendar the moment you sign up so you can cancel before being charged if you decide not to continue.",
    ],
    quiz: [
      {
        question: "How often should you audit your subscriptions?",
        options: [
          "Only once when you first sign up for each service",
          "Every three months to cancel services that are not providing value",
          "Once a year during a financial review",
        ],
        correctIndex: 1,
      },
      {
        question: "What two questions should you ask about each subscription during an audit?",
        options: [
          "Is it popular and does my friend use it?",
          "Have I used it recently and does the value justify the cost?",
          "Is it the cheapest service of its kind and does it have good reviews?",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do immediately when starting a free trial?",
        options: [
          "Upgrade to the paid plan immediately for more features",
          "Mark the trial end date so you can cancel before being charged if you choose",
          "Share your login with as many friends as possible",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-busk-1416-10",
    title: "Setting Up Sinking Funds for Big Purchases",
    ageGroup: "14-16",
    category: "Planning",
    summary: "A sinking fund is a dedicated pool of money you build over time for a specific large purchase or expense.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "save",
    body: [
      "A sinking fund is a savings account — or a designated portion of a savings account — that you build up gradually for a specific future expense. Common sinking funds include one for holiday gifts, one for a car (if you are saving toward a first vehicle), one for tech upgrades, or one for a special trip or experience.",
      "The strategy is to divide the target amount by the number of weeks or months until you need it, and then set aside that amount from each paycheck or allowance. When the expense arrives, the money is ready and waiting — without disrupting your regular budget or requiring you to dip into your general savings.",
      "Sinking funds work because they distribute the financial impact of large, occasional expenses across many smaller, manageable contributions. Instead of a $200 expense hitting your budget all at once in December, you set aside $4 per week for a year and the money is there when you need it. It is one of the most practical budgeting tools available.",
    ],
    quiz: [
      {
        question: "What is a sinking fund?",
        options: [
          "A type of bank account that charges you fees",
          "A dedicated pool of money built gradually for a specific future expense",
          "A loan that sinks you into debt",
        ],
        correctIndex: 1,
      },
      {
        question: "How do you calculate how much to contribute to a sinking fund each week?",
        options: [
          "Divide the target amount by the number of weeks until you need it",
          "Save whatever feels comfortable after spending",
          "Contribute the same amount as your oldest savings goal",
        ],
        correctIndex: 0,
      },
      {
        question: "What problem do sinking funds solve?",
        options: [
          "They eliminate the need for a budget entirely",
          "They distribute the impact of large occasional expenses into manageable regular contributions",
          "They earn much higher interest than regular savings",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Banking and Accounts (10) ---
  {
    id: "lib-ba-1416-01",
    title: "Understanding Your Checking Account",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Your checking account is your financial hub — understanding every feature of it helps you use it effectively.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "briefcase",
    body: [
      "A checking account is designed for active money management — deposits flow in and purchases flow out. It is connected to your debit card for everyday spending and is the account from which you pay for things. Understanding every feature of your checking account prevents mistakes and helps you get the most out of it.",
      "Key features to know: your account number (needed for direct deposit and transfers), your routing number (identifies your bank), your available balance versus your posted balance (available reflects pending transactions; posted shows completed ones), and your monthly statement cycle.",
      "Most banks offer alerts — text or email notifications when your balance drops below a set threshold, when a large transaction posts, or when a deposit arrives. Setting up these alerts takes a few minutes and dramatically improves your awareness of account activity, helping you catch errors or unexpected charges quickly.",
    ],
    quiz: [
      {
        question: "What is a routing number?",
        options: [
          "Your personal account password",
          "A number that identifies your specific bank in financial transactions",
          "The number of transactions allowed per month",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the difference between available balance and posted balance?",
        options: [
          "There is no difference — they are always the same",
          "Available balance reflects pending transactions; posted balance shows only completed ones",
          "Posted balance is always higher than available balance",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the benefit of setting up account balance alerts?",
        options: [
          "It increases your interest rate",
          "It helps you quickly catch errors or unexpected charges",
          "It automatically transfers money when balance is low",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-02",
    title: "High-Yield Savings Accounts: Earn More",
    ageGroup: "14-16",
    category: "Basics",
    summary: "High-yield savings accounts pay significantly more interest than standard savings accounts for the same safety.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "trending-up",
    body: [
      "A standard savings account at a traditional bank might pay 0.01% to 0.10% annual interest — meaning $1,000 earns just ten cents to a dollar per year. A high-yield savings account (HYSA) at an online bank often pays 20 to 50 times more interest for the same amount, sometimes 4% to 5% annually. For the same safety level and FDIC protection, you earn meaningfully more.",
      "High-yield savings accounts are typically offered by online-only banks, which have lower overhead than traditional banks and pass some of those savings to customers through higher interest rates. They are just as safe as traditional bank accounts — fully FDIC insured — but earn significantly more on the same balance.",
      "The practical impact: $1,000 in a standard savings account earning 0.05% grows by 50 cents in a year. The same $1,000 in an HYSA earning 4.5% grows by $45 in a year. As your savings grow larger, this difference becomes increasingly significant. Switching savings to a high-yield account is one of the simplest improvements you can make.",
    ],
    quiz: [
      {
        question: "Why do high-yield savings accounts pay more interest than traditional savings accounts?",
        options: [
          "They take more risk with your money to earn higher returns",
          "Online banks have lower overhead and share savings through higher interest rates",
          "They require a minimum balance of over $100,000",
        ],
        correctIndex: 1,
      },
      {
        question: "Are high-yield savings accounts at online banks as safe as traditional bank accounts?",
        options: [
          "No — online banks are not insured by the FDIC",
          "Yes — they are fully FDIC insured and equally safe",
          "Only if you keep the account for more than five years",
        ],
        correctIndex: 1,
      },
      {
        question: "On $1,000 saved, approximately how much more does a 4.5% HYSA earn compared to a 0.05% account annually?",
        options: [
          "About the same amount",
          "About $44.50 more per year",
          "About $450 more per year",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-03",
    title: "Reading Your Bank Statement Like a Pro",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A thorough monthly statement review keeps your finances accurate and protects you from errors and fraud.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "book",
    body: [
      "A bank statement is a complete record of your account activity for a specific period. Reading it thoroughly — not just glancing at the balance — is one of the most important financial habits you can build. It takes about five minutes per month and can catch errors, fraud, and spending patterns you might otherwise miss.",
      "When reviewing your statement, check every transaction against your personal records. Each unfamiliar charge should be investigated — contact the bank if you see anything you did not authorize. Also note any fees charged — monthly maintenance fees, overdraft fees, or ATM fees — and consider whether you could reduce or eliminate them.",
      "Look at your ending balance and compare it to where you expected to be based on your budget. If the balance is lower than planned, identify which categories exceeded the budget. This monthly reconciliation — matching your budget to your actual bank activity — is how you keep your financial plan accurate over time.",
    ],
    quiz: [
      {
        question: "How often should you thoroughly review your bank statement?",
        options: [
          "Only when you suspect a problem",
          "Monthly — it takes about five minutes and catches important issues",
          "Only when applying for a job or apartment",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do when you see a transaction on your statement you do not recognize?",
        options: [
          "Assume it is correct and move on",
          "Investigate and contact the bank if it was not authorized",
          "Wait until next month to see if it clears up",
        ],
        correctIndex: 1,
      },
      {
        question: "What is 'reconciling' your budget against your bank statement?",
        options: [
          "Depositing extra money to match your budget",
          "Comparing your planned budget to your actual bank activity to keep your plan accurate",
          "Canceling your account and starting over",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-04",
    title: "Debit vs Credit: Key Differences",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Debit and credit cards look identical but function very differently — understanding both prevents costly mistakes.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "credit-card",
    body: [
      "A debit card accesses money you already have in your bank account. When you swipe it, that money is immediately deducted from your balance. You can only spend what is available — no more. A credit card, by contrast, lets you make purchases using money borrowed from the card issuer, with the expectation that you will pay it back — ideally in full each month.",
      "The key risks differ: with a debit card, the main risk is overdrafting (spending more than your balance). With a credit card, the main risk is carrying a balance that accrues interest — sometimes 20% to 30% annually — which can grow rapidly if not paid in full each month. Credit card debt is one of the most common financial difficulties young adults face.",
      "Credit cards have advantages over debit cards when used responsibly: stronger fraud protection, the ability to build a credit score, and sometimes rewards like cash back or points. The critical rule is simple: only charge what you can pay off completely at the end of each billing cycle. If you do this, credit cards are a powerful tool. If you do not, they become expensive debt.",
    ],
    quiz: [
      {
        question: "What happens when you swipe a debit card for a purchase?",
        options: [
          "The bank lends you the money to pay later",
          "Money is immediately deducted from your existing bank balance",
          "You earn rewards points on each purchase",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the main risk of carrying a credit card balance?",
        options: [
          "Your credit card might be declined",
          "Interest of 20% to 30% annually can make the debt grow rapidly",
          "The card expires and you lose the balance",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the critical rule for using a credit card responsibly?",
        options: [
          "Pay the minimum payment each month",
          "Only charge what you can pay off completely at the end of each billing cycle",
          "Keep a small balance to build credit faster",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-05",
    title: "Staying Safe with Mobile Banking",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Mobile banking is convenient and secure when you follow the right security practices consistently.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "lock",
    body: [
      "Mobile banking apps let you manage your accounts from anywhere, which is incredibly convenient — but convenience also means the app is a target for cybercriminals. Protecting your mobile banking requires consistent security habits, not just a one-time setup.",
      "Core security practices: use a strong, unique password for your banking app; enable biometric authentication (fingerprint or face recognition) if available; never use banking apps on public Wi-Fi unless you have a VPN; and set up transaction alerts for real-time awareness of all account activity.",
      "Be especially alert for smishing — fraudulent text messages impersonating your bank that contain a link. Clicking these links can lead to fake login pages that steal your credentials. If you receive a suspicious message claiming to be from your bank, do not tap the link — instead, open your bank's official app or website directly and check for any actual alerts there.",
    ],
    quiz: [
      {
        question: "What is biometric authentication in a banking app?",
        options: [
          "A type of investment account",
          "Using fingerprint or face recognition to log in securely",
          "A method of checking your credit score",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you avoid using banking apps on public Wi-Fi?",
        options: [
          "Public Wi-Fi is always slower",
          "Public networks can be monitored by others, exposing your login credentials",
          "Banking apps are programmed to disable on public Wi-Fi",
        ],
        correctIndex: 1,
      },
      {
        question: "What is 'smishing'?",
        options: [
          "A type of savings account",
          "Fraudulent text messages impersonating your bank to steal your credentials",
          "A method of sending money internationally",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-06",
    title: "How Direct Deposit Works",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Direct deposit sends your paycheck automatically into your bank account — faster, safer, and more convenient than a paper check.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "dollar-sign",
    body: [
      "Direct deposit is an electronic transfer of your paycheck directly into your bank account on payday — no physical check to pick up or deposit. Employers send your payment to your bank using your account and routing numbers, and it appears in your account automatically, often before you even wake up on payday.",
      "To set up direct deposit, you provide your employer with a direct deposit form showing your bank's routing number and your account number. Your bank can provide both, and most banks have a pre-filled direct deposit form available in their app. Once set up, it runs automatically every pay period without any action on your part.",
      "Direct deposit is generally faster and safer than paper checks — funds are available immediately rather than requiring a check to clear, and there is no risk of a check being lost or stolen. Many banks also offer additional benefits to customers who use direct deposit, such as fee waivers or early access to funds.",
    ],
    quiz: [
      {
        question: "What information does an employer need to set up direct deposit?",
        options: [
          "Your credit score and Social Security number only",
          "Your bank's routing number and your account number",
          "Your bank's physical address and your debit card number",
        ],
        correctIndex: 1,
      },
      {
        question: "What is one advantage of direct deposit over receiving a paper check?",
        options: [
          "Direct deposit pays you more money per hour",
          "Funds are available immediately without waiting for a check to clear",
          "Direct deposit earns you interest on every payment",
        ],
        correctIndex: 1,
      },
      {
        question: "Once set up, how often does direct deposit require action from you?",
        options: [
          "You must confirm each deposit manually",
          "No action is needed — it runs automatically every pay period",
          "You must log in to your bank to release the funds",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-07",
    title: "Avoiding ATM Fees",
    ageGroup: "14-16",
    category: "Basics",
    summary: "ATM fees are small individually but add up significantly over time — avoiding them is simple with the right habits.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "percent",
    body: [
      "Using an ATM outside your bank's network typically results in two fees: one from the ATM owner and one from your bank, often totaling $3 to $5 per transaction. This might seem insignificant, but using an out-of-network ATM twice a week adds up to $300 or more per year — paid simply for access to your own money.",
      "Avoiding ATM fees is straightforward: always use ATMs within your bank's network (usually labeled or identified in your bank's app), or get cash back when making a debit card purchase at a grocery store or pharmacy — this is usually free. Many banks reimburse ATM fees up to a certain amount monthly if you ask or choose the right account type.",
      "Reducing cash usage overall also reduces ATM dependence. Most purchases can be made by debit card, and tracking debit purchases in your bank app is often more accurate than tracking cash. Reserve ATM withdrawals for situations where cash is specifically needed and plan them around in-network machines.",
    ],
    quiz: [
      {
        question: "What two fees are typically charged when using an out-of-network ATM?",
        options: [
          "A deposit fee and a withdrawal fee",
          "A fee from the ATM owner and a fee from your bank",
          "A processing fee and a monthly service fee",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a free alternative to using an ATM for cash?",
        options: [
          "Withdrawing from a credit card",
          "Getting cash back when making a debit purchase at a grocery store",
          "Asking a friend to lend you cash temporarily",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you identify ATMs in your bank's network?",
        options: [
          "All ATMs charge the same fee regardless of network",
          "Use your bank's app to find in-network ATMs near you",
          "Only ATMs inside banks are ever in-network",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-08",
    title: "Joint Accounts: Banking with a Parent",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A joint account with a parent lets you build real banking experience with appropriate oversight while you are a minor.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "users",
    body: [
      "Most people under 18 cannot open a bank account independently — a parent or guardian must be a co-owner on the account. This is called a joint account, and both the teen and the parent have full access. This arrangement allows you to build genuine banking experience while your parent maintains visibility into your financial activity.",
      "Having a parent as a co-owner is not a disadvantage — it is an opportunity. Many families use the joint account period as a time to have real conversations about money management: reviewing statements together, discussing spending patterns, and building habits collaboratively. Parents can offer guidance when they see patterns worth addressing, without controlling your decisions.",
      "As you approach 18, you can typically transition the account to your sole ownership or open an independent account. The banking habits, credit history, and financial awareness you built during the joint account period carry forward and make that transition significantly smoother.",
    ],
    quiz: [
      {
        question: "Why do most people under 18 require a joint account with a parent?",
        options: [
          "Banks do not trust teenagers with money",
          "Minors cannot legally be sole owners of bank accounts in most cases",
          "Joint accounts earn higher interest rates",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a benefit of having a parent as a co-owner of your account?",
        options: [
          "The parent takes control of all spending decisions",
          "It creates opportunities for real conversations about money management",
          "You never need to check the account yourself",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens to your banking habits when you transition to a solo account at 18?",
        options: [
          "All previous habits reset and you start fresh",
          "The habits and financial awareness from the joint account period carry forward",
          "You must pass a financial test before opening an adult account",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-09",
    title: "Fraud Alerts and Account Protection",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Setting up fraud alerts and knowing how to respond to suspicious activity protects your money before damage occurs.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shield",
    body: [
      "A fraud alert is a notification your bank sends you when activity on your account matches patterns associated with fraud — an unusual location, an unusually large purchase, or multiple rapid transactions. These alerts let you confirm legitimate activity or quickly report unauthorized use before more damage is done.",
      "Set up all available alerts through your bank's app or website: balance threshold alerts, large transaction alerts, new device login alerts, and any others offered. Configure them to go to both your phone and email so you receive them even if one channel is inaccessible. Responding promptly to fraud alerts is what limits financial damage.",
      "If you receive an alert for a transaction you did not make, contact your bank immediately — not through a link in the alert message, but through the official app or phone number on the back of your card. Banks have fraud resolution teams available 24/7, and the faster you report unauthorized activity, the more protected you are under federal fraud protection rules.",
    ],
    quiz: [
      {
        question: "What triggers a fraud alert from your bank?",
        options: [
          "Any transaction over twenty dollars",
          "Account activity matching patterns associated with fraud",
          "Making a purchase in a foreign language",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do if you receive a fraud alert for a transaction you did not make?",
        options: [
          "Respond through the link in the alert message",
          "Wait a few days to see if the charge reverses itself",
          "Contact the bank immediately through their official app or the number on your card",
        ],
        correctIndex: 2,
      },
      {
        question: "Why should you set fraud alerts on both your phone and email?",
        options: [
          "To receive two notifications per transaction",
          "So you receive alerts even if one channel is temporarily inaccessible",
          "Banks require two contact methods for legal reasons",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ba-1416-10",
    title: "When and Why to Switch Banks",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Not all banks are equally good for your situation — knowing when to switch can save fees and improve your banking experience.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "compass",
    body: [
      "Most people stay with their first bank out of habit even when better options exist. But banks differ meaningfully in fees, interest rates, ATM network size, app quality, and customer service. Periodically evaluating your banking relationship — especially as your needs change — ensures you are using a bank that serves you well.",
      "Reasons to consider switching: your bank charges monthly fees that could be avoided elsewhere, the app is difficult to use, the ATM network is small and expensive, the savings interest rate is far below what alternatives offer, or customer service is consistently unhelpful. Any of these individually might be worth the minor inconvenience of switching.",
      "Switching banks is easier than most people expect. Open the new account first, redirect any direct deposits or automatic payments to the new account, confirm everything has moved successfully, and then close the old account. The process typically takes two to three weeks and the benefits can last for years.",
    ],
    quiz: [
      {
        question: "What is a good reason to consider switching banks?",
        options: [
          "Your current bank's name is not exciting",
          "Your bank charges avoidable fees that better alternatives would not charge",
          "You have had the account for more than one year",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do before closing your old bank account when switching?",
        options: [
          "Close the old account first, then open the new one",
          "Open the new account and move all deposits and payments to it first",
          "Ask the old bank to transfer everything automatically",
        ],
        correctIndex: 1,
      },
      {
        question: "How long does switching banks typically take?",
        options: [
          "Several months of complex paperwork",
          "About two to three weeks",
          "Instantly, with no transition period needed",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Smart Shopping (10) ---
  {
    id: "lib-shop-1416-01",
    title: "The True Cost of a Purchase",
    ageGroup: "14-16",
    category: "Habits",
    summary: "The price tag is just the beginning — understanding the full cost of a purchase leads to much better decisions.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "dollar-sign",
    body: [
      "The true cost of a purchase extends well beyond the listed price. For physical items, the true cost includes: purchase price, tax, shipping (if applicable), any required accessories, maintenance or replacement costs over time, and the opportunity cost — what else that money could have done.",
      "For subscription products and services, the true cost is the monthly or annual fee multiplied by how long you will actually use it. Many subscriptions are purchased with high enthusiasm and low usage — the true cost ends up being much higher per actual use than it appeared at purchase.",
      "Before a significant purchase, calculate the true cost honestly. If a gaming headset requires a $30 charging dock and $20 replacement ear pads per year, the $80 headset actually costs $130 in the first year. This true cost calculation helps you compare options accurately and prevents expensive surprises.",
    ],
    quiz: [
      {
        question: "What does the 'true cost' of a purchase include beyond the price tag?",
        options: [
          "Only the price tag — nothing else",
          "Price, tax, accessories, maintenance, shipping, and opportunity cost",
          "Only price and tax",
        ],
        correctIndex: 1,
      },
      {
        question: "For a subscription, what is the most accurate way to calculate its true cost?",
        options: [
          "The first month's fee only",
          "The monthly fee multiplied by how long you will realistically use it",
          "The annual fee divided by 12",
        ],
        correctIndex: 1,
      },
      {
        question: "What is 'opportunity cost' in a purchase decision?",
        options: [
          "The price difference between two stores",
          "What else the money could have done if not spent on this purchase",
          "The cost of returning an item",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-02",
    title: "Thrift Shopping: Finding Quality for Less",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Thrift and secondhand shopping has become a mainstream way to find quality clothing and items at a fraction of the cost.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shopping-bag",
    body: [
      "Thrift shopping — buying secondhand clothing, accessories, and goods from thrift stores, consignment shops, or resale apps — has become genuinely popular among teenagers and young adults who want quality items without the full retail price. It is both financially smart and environmentally responsible, giving items a second life rather than sending them to landfills.",
      "Effective thrift shopping requires knowing what you are looking for before you go. Browse with a list of items you actually need, inspect each piece carefully for quality and condition, and check labels for brands and materials. The best finds come from knowing your sizes, understanding fabric quality, and being patient over multiple visits.",
      "Online resale platforms like Depop, Poshmark, and ThredUp let you search secondhand items by size, brand, and style — making the process faster and more targeted. For name-brand or vintage items, these platforms often offer significantly better prices than retail while maintaining item quality.",
    ],
    quiz: [
      {
        question: "What makes thrift shopping both financially smart and environmentally responsible?",
        options: [
          "It allows you to buy more items at once",
          "It saves money and gives items a second life rather than sending them to landfills",
          "Thrift stores always carry newer items than retail stores",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do before going thrift shopping to shop effectively?",
        options: [
          "Browse with no plan and buy whatever looks interesting",
          "Know what items you are looking for, your sizes, and quality indicators",
          "Bring a friend to make all purchasing decisions for you",
        ],
        correctIndex: 1,
      },
      {
        question: "What advantage do online resale platforms offer over in-store thrift shopping?",
        options: [
          "Items are always free on resale platforms",
          "You can search by size, brand, and style for more targeted shopping",
          "Online platforms have better return policies",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-03",
    title: "Buying Refurbished Electronics Safely",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Certified refurbished electronics offer quality at significantly reduced prices when purchased from the right sources.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "smartphone",
    body: [
      "Refurbished electronics are devices that were returned, repaired to factory standards, tested, and resold — often at 20% to 40% below the new price. When purchased from reputable sources — the manufacturer directly, major retailers with certified refurbished programs, or well-rated resellers — they offer excellent value for the same quality as new.",
      "The key distinction is between 'certified refurbished' and 'used as-is.' Certified refurbished devices have been inspected, repaired, and tested to meet specific quality standards and typically come with a warranty. Used or uncertified devices come with no guarantees. Always purchase certified refurbished from established sources with clear return policies.",
      "Before buying refurbished, check: who certified and refurbished the device, what warranty it comes with, what the return policy is, and whether it is unlocked or carrier-restricted. Asking these questions takes a few minutes and ensures you get the value you expect from a refurbished purchase.",
    ],
    quiz: [
      {
        question: "What makes a 'certified refurbished' device different from a regular used device?",
        options: [
          "It has been used by fewer people",
          "It has been inspected, repaired, and tested to quality standards, usually with a warranty",
          "It is newer than a used device",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a typical price discount for certified refurbished electronics?",
        options: [
          "About 5% below new price",
          "20% to 40% below new price",
          "Exactly the same as new price",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you check before purchasing a refurbished device?",
        options: [
          "The color options available",
          "Who certified it, the warranty terms, return policy, and whether it is unlocked",
          "Whether it was previously owned by a celebrity",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-04",
    title: "The Hidden Cost of Fast Fashion",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Cheap, trendy clothing often costs more in the long run than it appears — and comes with environmental consequences.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "layers",
    body: [
      "Fast fashion refers to cheaply produced clothing designed to reflect current trends and then quickly become outdated, encouraging consumers to buy more, more often. While individual items cost very little, the habit of buying frequently adds up significantly — and the low prices are typically achieved by reducing quality, leading to clothing that wears out faster and needs replacing sooner.",
      "A better-quality piece of clothing purchased once and worn for years often costs less over time than buying multiple cheaper versions of the same item repeatedly. A $50 pair of jeans worn 200 times is a better value than three $20 pairs each worn 30 times — both financially and for the closet clutter they create.",
      "The environmental impact is also meaningful — fast fashion produces enormous textile waste as out-of-season or worn-out items are discarded. Making intentional clothing purchases — fewer items of better quality, secondhand when possible — is smarter financially and better for the environment.",
    ],
    quiz: [
      {
        question: "Why can fast fashion cost more over time than it appears?",
        options: [
          "Fast fashion stores raise prices frequently",
          "Low-quality items wear out quickly and need replacement, adding up over time",
          "Fast fashion items are always more expensive than quality alternatives",
        ],
        correctIndex: 1,
      },
      {
        question: "Comparing a $50 quality pair of jeans worn 200 times to three $20 pairs worn 30 times each, which is the better value?",
        options: [
          "The three $20 pairs because each individual item costs less",
          "The $50 quality pair because the cost per wear is lower",
          "They are exactly the same value",
        ],
        correctIndex: 1,
      },
      {
        question: "What is an alternative to fast fashion that is both financially smart and better for the environment?",
        options: [
          "Buying new clothing every week regardless of quality",
          "Fewer intentional purchases of better quality, secondhand when possible",
          "Making your own clothing from scratch",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-05",
    title: "Using Cashback Apps to Save Money",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Cashback apps and browser extensions automatically return a percentage of your purchases — money back for things you were already buying.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "percent",
    body: [
      "Cashback apps and browser extensions work by giving you a small percentage of your purchase price back when you shop through their platform or activate their offer. These are not discounts you have to chase — they are automatic savings on purchases you were going to make anyway. Common options include Rakuten, Honey, and various store loyalty apps.",
      "The returns are typically small percentages — 1% to 10% depending on the store and promotion — but they accumulate meaningfully over many purchases. Someone who uses cashback consistently on all their online purchases might earn $30 to $100 per year in returns without changing any buying behavior.",
      "To use cashback effectively: activate offers before completing a purchase (not after), check which stores offer the highest rates, and cash out your accumulated balance periodically rather than letting it sit unused. Read the terms to understand any minimum payout thresholds or expiration rules.",
    ],
    quiz: [
      {
        question: "How do cashback apps and extensions save you money?",
        options: [
          "They reduce the listed price of items by 50%",
          "They return a percentage of your purchase price on things you were already buying",
          "They find lower prices at competing stores automatically",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you activate a cashback offer for maximum benefit?",
        options: [
          "After completing a purchase to claim the reward retroactively",
          "Before completing the purchase so the cashback applies to the transaction",
          "Any time within 30 days of the purchase",
        ],
        correctIndex: 1,
      },
      {
        question: "What does 'minimum payout threshold' mean in cashback program terms?",
        options: [
          "The minimum amount you must spend to earn any cashback",
          "The minimum accumulated cashback balance required before you can withdraw it",
          "The minimum number of purchases before the program activates",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-06",
    title: "The Real Cost of Subscriptions",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Subscriptions are designed to feel affordable monthly but cost significantly more than most people realize annually.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "clock",
    body: [
      "Subscriptions are priced in small monthly increments deliberately — $9.99 per month feels much less significant than $119.88 per year, even though they are the same amount. This psychological effect makes subscriptions easy to sign up for and difficult to cancel, because the monthly cost never feels large enough to warrant the effort of canceling.",
      "Adding up every subscription in your life — streaming services, music, gaming, cloud storage, apps, and services — often reveals a total that surprises people. Many teenagers discover they are spending $50 to $80 per month on subscriptions alone, with several they barely use.",
      "A practical approach: maintain a complete list of every subscription and its monthly cost. Review this list every three months and apply a strict standard: if you did not use a service actively in the past month, cancel it. You can always resubscribe later if you miss it — and many services offer promotional rates to returning subscribers.",
    ],
    quiz: [
      {
        question: "Why do subscriptions feel more affordable than they actually are?",
        options: [
          "Monthly amounts feel small compared to the same amount expressed annually",
          "Subscription services always discount their prices for teenagers",
          "Subscriptions are included in most data plans at no cost",
        ],
        correctIndex: 0,
      },
      {
        question: "How often should you review your subscriptions?",
        options: [
          "Only when you notice your budget is tight",
          "Every three months with a strict standard for each service",
          "Once per year during tax season",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a smart strategy if you cancel a subscription you might want later?",
        options: [
          "Never cancel — it is too risky",
          "Resubscribe if you miss it — many services offer promotional rates to returning subscribers",
          "Pay for the annual plan to prevent future price increases",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-07",
    title: "Price Matching: Using Store Policies to Your Advantage",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Many stores will match a competitor's lower price — knowing this policy can save you money without extra shopping trips.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "award",
    body: [
      "Price matching is a store policy that allows you to pay a competitor's lower price for the same item without leaving the store. Many large retailers — electronics stores, home goods stores, and some clothing retailers — offer price matching. Using it is simply a matter of showing the customer service desk proof of the lower price at a competitor.",
      "To use price matching effectively: research the price of an item before going to a store, find a lower price at a qualifying competitor, and bring the proof (a screenshot or printed page) to customer service at the store with the higher price. The process takes a few minutes and can save 10% to 30% on the same item.",
      "Read the price match policy before attempting it — different stores have different rules about which competitors qualify and whether the item must be identical. Online prices sometimes qualify, and sometimes only in-store prices from physical competitors count. Knowing the rules in advance makes the process smooth.",
    ],
    quiz: [
      {
        question: "What is price matching?",
        options: [
          "Negotiating a price with a store manager",
          "A store policy allowing you to pay a competitor's lower price at that store",
          "Comparing prices at different websites before buying",
        ],
        correctIndex: 1,
      },
      {
        question: "What do you need to bring to use a price match policy?",
        options: [
          "A loyalty card for the competitor store",
          "Proof of the lower price at a qualifying competitor — like a screenshot",
          "A receipt from a previous purchase",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you read a store's price match policy before attempting to use it?",
        options: [
          "Reading the policy earns you extra discounts",
          "Different stores have different rules about which competitors and prices qualify",
          "Stores charge a fee for price matching",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-08",
    title: "Buying Clothing Off-Season",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Buying seasonal clothing at the end of the season — when it goes on sale — can save 40% to 70% on the same items.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shopping-bag",
    body: [
      "Retailers need to clear seasonal inventory at the end of each season to make room for the next. This creates predictable, significant sales on clothing at the end of summer, end of winter, and at the change of each season. Discounts typically range from 40% to 70% off, making off-season purchases one of the most reliably good deals in retail.",
      "The challenge is planning ahead — buying a winter coat in March for next winter, or summer clothing in September. This requires knowing your sizes, thinking about what you will need in the coming year, and resisting the temptation to buy at full price when the season is current.",
      "Some seasonal items should always be bought off-season if possible: coats, boots, swimwear, and seasonal gear of any kind. For fashion-forward items where trends change year to year, off-season buying makes less sense. Classic, durable styles that you wear for multiple seasons are the best candidates for off-season purchases.",
    ],
    quiz: [
      {
        question: "Why do stores discount seasonal clothing at the end of the season?",
        options: [
          "To reward loyal customers for shopping year-round",
          "To clear inventory and make room for the next season",
          "Because the items become lower quality at the end of the season",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the typical discount range for end-of-season sales?",
        options: [
          "5% to 10% off",
          "40% to 70% off",
          "Exactly 25% off",
        ],
        correctIndex: 1,
      },
      {
        question: "Which types of items are best suited to off-season purchasing?",
        options: [
          "Trendy, fashion-forward items that change every year",
          "Classic, durable items like coats, boots, and seasonal gear worn for multiple years",
          "Only items that are on trend in the current season",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-09",
    title: "Buying in Bulk: When It Makes Sense",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Bulk buying can save significant money per unit on the right items — but it only makes sense when you will actually use them.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "package",
    body: [
      "Buying in bulk — purchasing larger quantities at a lower per-unit price — can save meaningful money on items you use consistently and regularly. Shampoo, soap, laundry detergent, toilet paper, and similar household consumables are excellent candidates for bulk buying because the savings are real and the items will definitely be used.",
      "The key question for any bulk purchase is: will I actually use all of this before it expires or spoils? Buying in bulk to save money on something you end up throwing away is not saving — it is waste. Perishable food, items with short shelf lives, and things you use infrequently are generally poor bulk buying choices.",
      "Another consideration is storage: do you have space to store the bulk quantity conveniently? Bulk items stored inconveniently often go unused. The unit price savings must be real (check the label) and the item must be one you will use in full before buying in bulk makes sense.",
    ],
    quiz: [
      {
        question: "What types of items are best suited to bulk buying?",
        options: [
          "Perishable foods and items with short shelf lives",
          "Non-perishable consumables you use consistently, like soap and shampoo",
          "Trendy clothing in large quantities",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the critical question to ask before a bulk purchase?",
        options: [
          "Is this the biggest container available?",
          "Will I actually use all of this before it expires or goes to waste?",
          "Is there a loyalty program that rewards bulk buying?",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is storage an important factor in bulk buying decisions?",
        options: [
          "Bulk items require special climate-controlled storage",
          "Items stored inconveniently often go unused, eliminating the savings benefit",
          "Stores charge extra for items that require storage",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-shop-1416-10",
    title: "When to Spend More for Better Quality",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Strategic investment in quality items that you use daily and rely on saves money over time and reduces frustration.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "star",
    body: [
      "Not all purchases benefit from bargain hunting. Some items — tools, shoes, backpacks, headphones, and other daily-use items — genuinely perform better and last longer at a higher price point, making them cheaper over the full period of use despite the higher initial investment.",
      "The items most worth investing in are those you use every day or rely on for important tasks, those that experience significant physical wear, and those where failure is particularly inconvenient or costly. A quality backpack that lasts four years of daily school use, a pair of running shoes that prevents foot problems, or reliable headphones that do not need constant replacement are all good investments.",
      "Conversely, items worth keeping cheap: things used rarely, items that will quickly become outdated regardless of quality, and anything you are not confident you will keep using. For these, the cheapest adequate option is the right financial choice. The skill is knowing which category a purchase falls into before buying.",
    ],
    quiz: [
      {
        question: "What makes an item worth spending more on for quality?",
        options: [
          "Having a well-known brand name",
          "Being used daily, subject to physical wear, or relied upon for important tasks",
          "Costing more than twenty dollars",
        ],
        correctIndex: 1,
      },
      {
        question: "Which type of item should you keep cheap?",
        options: [
          "Items used every day for important tasks",
          "Items used rarely, quickly outdated, or ones you are unsure you will keep using",
          "The most popular items among your friends",
        ],
        correctIndex: 1,
      },
      {
        question: "What skill does effective quality-vs-price decision making require?",
        options: [
          "Always choosing the most expensive option available",
          "Knowing which purchase category an item falls into before buying",
          "Consulting a professional for every purchase",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Earning and Working (10) ---
  {
    id: "lib-ew-1416-01",
    title: "Getting Your First Part-Time Job",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A first part-time job teaches work habits, financial responsibility, and social skills that no classroom can fully replicate.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "briefcase",
    body: [
      "A part-time job during high school is one of the most valuable experiences available to teenagers. Beyond the income, it builds work ethic, time management, customer service skills, and professional habits that employers look for throughout your career. Starting early gives you an advantage that compounds over time.",
      "Common first jobs for teenagers include food service, retail, grocery stores, movie theaters, and recreation centers. When applying, emphasize your reliability, willingness to learn, and any relevant experience — school clubs, sports leadership, volunteer work. Most first employers care more about attitude than experience.",
      "Before accepting a job, understand the commitment clearly: how many hours per week, what your schedule will look like, and how you will manage school and other responsibilities. Start with fewer hours than you think you can handle and increase gradually if it is working well — it is easier to add hours than to reduce them.",
    ],
    quiz: [
      {
        question: "Beyond income, what valuable skills does a part-time job build?",
        options: [
          "Only the ability to work in a specific industry",
          "Work ethic, time management, customer service, and professional habits",
          "Skills only relevant to that specific employer",
        ],
        correctIndex: 1,
      },
      {
        question: "What do most first employers care about more than experience?",
        options: [
          "Your GPA and academic performance",
          "Attitude — reliability and willingness to learn",
          "Whether you have worked in the same industry before",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you start with fewer hours than you think you can handle?",
        options: [
          "Employers prefer employees who work very few hours",
          "It is easier to add hours later than to reduce them once committed",
          "Fewer hours always means higher pay per hour",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-02",
    title: "How to Read Your Paycheck",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Your first paycheck contains more information than just your pay — understanding every line protects your earnings.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "dollar-sign",
    body: [
      "A paycheck or pay stub contains several key sections: gross pay (what you earned before deductions), deductions (taxes and other withholdings), and net pay (what you actually receive — your 'take-home' pay). Understanding each section ensures you receive correct payment and understand where your money goes.",
      "Gross pay is calculated by multiplying your hourly rate by hours worked. Deductions include federal income tax, state income tax (if applicable), and FICA taxes (Social Security and Medicare). These are required by law. Some employers also deduct for benefits like health insurance, but this is less common for teen part-time jobs.",
      "Check every pay stub for accuracy: confirm the hours match your records, verify the hourly rate is correct, and ensure deductions match what you expect. Errors do occur, and they are always more easily resolved when caught quickly. Keep your pay stubs for at least a year — you will need them for tax filing.",
    ],
    quiz: [
      {
        question: "What is 'gross pay'?",
        options: [
          "The amount you take home after all deductions",
          "What you earned before any deductions are taken out",
          "The taxes withheld from your paycheck",
        ],
        correctIndex: 1,
      },
      {
        question: "What is 'net pay'?",
        options: [
          "Your total annual salary",
          "The amount you actually receive after all deductions",
          "The amount before overtime is added",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you verify every time you receive a pay stub?",
        options: [
          "That the company logo looks correct",
          "That hours, pay rate, and deductions are all accurate",
          "Only the net pay amount",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-03",
    title: "Why Taxes Are Taken Out of Your Pay",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Understanding why taxes are withheld from your paycheck — and how they work — prevents surprises and builds financial literacy.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "percent",
    body: [
      "When you receive a paycheck, several taxes are automatically withheld by your employer and sent directly to the government on your behalf. This system — called withholding — ensures taxes are paid throughout the year rather than in one large payment at tax time. The amounts withheld are based on forms you fill out when you start a job.",
      "The main taxes withheld are federal income tax (a percentage of your earnings sent to the federal government), state income tax (in most states), and FICA taxes — a combined 7.65% split between Social Security (6.2%) and Medicare (1.45%). Your employer also pays a matching FICA contribution.",
      "If more tax is withheld than you actually owe based on your annual income, you receive a refund after filing your tax return. If less is withheld than you owe, you pay the difference. For most teenagers with part-time income, the withheld amount is typically close to or slightly more than what is owed.",
    ],
    quiz: [
      {
        question: "What does 'withholding' mean in the context of taxes?",
        options: [
          "The government withholding your paycheck for late taxes",
          "Your employer automatically sending a portion of your pay to the government throughout the year",
          "Choosing to not pay taxes until the end of the year",
        ],
        correctIndex: 1,
      },
      {
        question: "What are FICA taxes?",
        options: [
          "Federal income taxes paid by corporations",
          "Combined Social Security and Medicare taxes paid by both employee and employer",
          "A type of sales tax on purchases",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens if more tax is withheld from your paychecks than you actually owe?",
        options: [
          "The extra money is kept by the government",
          "You receive a refund after filing your tax return",
          "It automatically reduces your FICA contributions",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-04",
    title: "Turning Babysitting Into a Business",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Treating babysitting as a real service business rather than a casual favor leads to higher pay, repeat clients, and genuine work experience.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "users",
    body: [
      "Babysitting is one of the most accessible ways for teenagers to earn significant hourly income — often $10 to $20 per hour depending on your area. Treating it as a real business rather than a casual arrangement dramatically improves your results: you earn more, get more referrals, and build skills that apply across many careers.",
      "To run babysitting like a business: set a consistent rate (research what others in your area charge), create a one-page profile with your availability and experience, consider a basic babysitting certification course (Red Cross offers one), and follow up after each job with a brief thank-you to the family. These small professional touches set you apart.",
      "Satisfied babysitting clients are a powerful referral network. One family recommending you to another can quickly build a roster of regular clients. Building a strong reputation in your network — being reliable, caring, and communicative — is how babysitting income grows from occasional to consistent.",
    ],
    quiz: [
      {
        question: "What typically happens to babysitting income when you treat it as a real business?",
        options: [
          "Income decreases because parents prefer casual arrangements",
          "You earn more, get more referrals, and build transferable professional skills",
          "You must pay more taxes on business income",
        ],
        correctIndex: 1,
      },
      {
        question: "What is one professional touch that sets you apart as a babysitter?",
        options: [
          "Charging as little as possible to get the most clients",
          "Getting a basic babysitting certification from organizations like the Red Cross",
          "Always being available at any time with no schedule",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you grow babysitting income from occasional to consistent?",
        options: [
          "By advertising in national publications",
          "By building a strong reputation that generates referrals within your network",
          "By babysitting for free initially to build experience",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-05",
    title: "Developing Freelance Skills as a Teenager",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Building freelance-worthy skills during high school creates income opportunities with flexible hours and strong long-term value.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "star",
    body: [
      "Freelancing means offering specific skills to clients for payment per project or per hour, rather than working a set schedule for one employer. For teenagers, developing freelance-ready skills can open income opportunities that are flexible, higher-paying, and more aligned with genuine interests. Examples include graphic design, video editing, photography, tutoring, writing, and social media management.",
      "Building these skills does not require formal training — many of the best resources are free online. Platforms like YouTube, Skillshare, and Coursera offer tutorials in virtually every marketable skill. A portfolio — a collection of your work — is often more valuable to a potential client than a degree or certification.",
      "Start by offering services to people you know at low or no cost to build a portfolio. Take on projects that challenge you slightly beyond your current skill level to accelerate growth. As your portfolio improves, you can raise your rates and expand to clients outside your immediate network.",
    ],
    quiz: [
      {
        question: "What is freelancing?",
        options: [
          "Working a fixed schedule for one employer",
          "Offering specific skills to clients for payment per project, without a fixed employer",
          "Working for free to build experience",
        ],
        correctIndex: 1,
      },
      {
        question: "What often matters more to freelance clients than formal education?",
        options: [
          "How long you have been in school",
          "A portfolio showing examples of your actual work",
          "Recommendations from teachers",
        ],
        correctIndex: 1,
      },
      {
        question: "How should you price your services when starting as a new freelancer?",
        options: [
          "Charge the highest possible rate immediately",
          "Start with lower rates or free work to build a portfolio, then raise rates as it grows",
          "Always charge the same rate regardless of experience level",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-06",
    title: "Building a Resume Before Your First Job",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A strong resume for a first job focuses on experiences, skills, and qualities that demonstrate reliability and potential.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "book",
    body: [
      "A resume for a first job does not need work history — it needs to communicate that you are reliable, capable, and enthusiastic. Relevant content includes: school activities, sports, clubs, volunteer work, babysitting or neighborhood services, honors and awards, and any special skills. These experiences demonstrate work ethic and teamwork even without formal employment.",
      "Format your resume clearly and simply: your name and contact information at the top, followed by education, relevant experience, activities/leadership, and skills. Keep it to one page. Use specific, action-oriented language: 'led team fundraiser that raised $500' is stronger than 'helped with a school fundraiser.'",
      "Proofread every word before submitting. A single spelling error on a resume can disqualify an otherwise strong candidate because it signals carelessness. Have a parent, teacher, or counselor review it before you send it anywhere. Their feedback will almost certainly improve it.",
    ],
    quiz: [
      {
        question: "What should a first-job resume include if you have no formal work history?",
        options: [
          "Nothing — a resume requires paid work history",
          "School activities, sports, clubs, volunteer work, and relevant skills",
          "A detailed list of your favorite classes",
        ],
        correctIndex: 1,
      },
      {
        question: "Which resume description is more effective?",
        options: [
          "'Helped with a school fundraiser'",
          "'Led team fundraiser that raised $500'",
          "Both are equally effective",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is proofreading especially important for a job application resume?",
        options: [
          "Employers only read resumes that are error-free",
          "A single spelling error can signal carelessness and disqualify a strong candidate",
          "Proofreading is a skill employers specifically test for",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-07",
    title: "Balancing Schoolwork and a Part-Time Job",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A part-time job during high school is valuable — but not if it comes at the cost of academic performance or health.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "clock",
    body: [
      "Research consistently shows that students who work a moderate number of hours per week (10 to 15) while in school maintain academic performance and develop valuable skills. Those who work significantly more than 15 to 20 hours per week begin to see academic performance decline and report higher stress levels. The balance matters.",
      "Before starting a job, be honest about your school workload, extracurricular commitments, and study requirements. If you have a heavy academic semester, working fewer hours or delaying the job may be the right choice. Protecting your academic standing preserves more opportunities long-term than short-term income can.",
      "Communicate openly with your employer about school commitments — exams, project deadlines, and academic seasons when you need reduced hours. Many employers, especially those who regularly hire high school students, are understanding of these needs. Establishing this understanding from the start prevents conflict later.",
    ],
    quiz: [
      {
        question: "What does research suggest about students who work 10-15 hours per week?",
        options: [
          "Academic performance always declines when working any hours",
          "They can maintain academic performance while developing valuable skills",
          "They earn significantly more than students who work more hours",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you consider working fewer hours or delaying a job?",
        options: [
          "Whenever income seems unnecessary",
          "During heavy academic semesters when school demands are high",
          "During summer when school is not in session",
        ],
        correctIndex: 1,
      },
      {
        question: "How should you handle school commitments like exams with your employer?",
        options: [
          "Quit the job during exam periods and rehire afterward",
          "Communicate openly so the employer understands your needs from the start",
          "Never mention school to an employer",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-08",
    title: "Setting Your Rate for Services",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Setting a fair, market-aware rate for your services ensures you are compensated appropriately for your time and skills.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "trending-up",
    body: [
      "Setting a rate for independent services — tutoring, lawn care, design work, pet sitting, cleaning — requires research and self-assessment. Research involves finding out what others in your area charge for the same service. Self-assessment involves honestly evaluating your experience level relative to others providing the same service.",
      "A common mistake is underpricing out of insecurity or fear of rejection. While starting slightly below market rate can help you build a first client base, charging dramatically below market rate signals low quality and attracts clients who will expect very low prices permanently. Pricing appropriately — at or slightly below market for your experience level — is the right approach.",
      "As you gain experience, testimonials, and a track record, raise your rates to reflect your growing value. Tell current clients about rate increases with reasonable notice and a brief explanation. Clients who value your work will typically stay; those who leave at the first rate increase were likely not long-term clients anyway.",
    ],
    quiz: [
      {
        question: "What is the right way to set a rate for independent services?",
        options: [
          "Choose the lowest price to attract the most clients",
          "Research market rates and assess your experience level honestly",
          "Charge the highest rate until clients push back",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a common mistake when setting a service rate?",
        options: [
          "Pricing too high for a new provider",
          "Under-pricing dramatically out of insecurity, which signals low quality",
          "Matching the exact rate of the most experienced providers",
        ],
        correctIndex: 1,
      },
      {
        question: "When should you raise your rates for existing clients?",
        options: [
          "Every week to reflect increasing inflation",
          "When your experience and track record justify it, with reasonable notice",
          "Never — clients who agree to a rate expect it to stay the same forever",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-09",
    title: "Save a Portion of Every Paycheck",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Automatically saving a percentage of every paycheck before spending any of it is one of the most powerful financial habits you can build.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "save",
    body: [
      "When your first paycheck arrives, the temptation is to spend it on things you have been wanting. But establishing the habit of saving before spending — right from the first paycheck — sets a pattern that will serve you for life. Even if you save only 10% to 20% of each check, the habit itself is invaluable.",
      "The most effective approach is to transfer your savings to a separate savings account immediately upon receiving pay — before paying for anything else. This 'pay yourself first' strategy removes savings from the pool of money you might spend and ensures it is protected regardless of what happens to the rest of your paycheck.",
      "As your income grows over your career, continue saving the same percentage (or increase it). The habit established now — treating savings as non-negotiable — will compound into significant wealth over time. People who save consistently from their first paycheck accumulate far more than those who start later with higher incomes.",
    ],
    quiz: [
      {
        question: "What is the most effective time to transfer savings from your paycheck?",
        options: [
          "At the end of the month after all expenses are paid",
          "Immediately upon receiving pay, before spending anything",
          "Only when there is money left over after spending",
        ],
        correctIndex: 1,
      },
      {
        question: "What does 'pay yourself first' mean?",
        options: [
          "Spending on yourself before paying any bills",
          "Transferring savings before paying for anything else",
          "Giving yourself a raise every month",
        ],
        correctIndex: 1,
      },
      {
        question: "Why do people who save from their first paycheck accumulate more than those who start later?",
        options: [
          "Early savers earn higher interest rates",
          "The habit established early compounds consistently over many more years",
          "Starting early is required by law",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-ew-1416-10",
    title: "Side Hustles That Fit a Student's Schedule",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Side hustles let you earn income on your own schedule without the commitment of a formal part-time job.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "compass",
    body: [
      "A side hustle is income-generating activity done alongside your main responsibilities — school, in this case. Unlike a formal part-time job, side hustles are flexible: you work when you have time and step back when school demands more attention. For students with variable schedules, this flexibility is often more practical than fixed employment.",
      "Effective student side hustles include: tutoring peers in subjects you excel at, reselling items purchased inexpensively at thrift stores or estate sales, creating and selling digital content, photography for events, providing tech help to neighbors, or social media management for local small businesses. Each works well with irregular availability.",
      "The key to a successful side hustle is finding one at the intersection of a skill you have, something others will pay for, and something that fits in hours you genuinely have available. Starting small — one or two regular clients or projects — allows you to calibrate the time commitment before scaling.",
    ],
    quiz: [
      {
        question: "What is the main advantage of a side hustle over a formal part-time job for students?",
        options: [
          "Side hustles always pay more per hour",
          "Flexible scheduling that can expand or contract with your school demands",
          "Side hustles do not require any skills",
        ],
        correctIndex: 1,
      },
      {
        question: "What is an example of a student-friendly side hustle?",
        options: [
          "A 40-hour-per-week management position",
          "Tutoring peers in subjects where you excel",
          "Starting a large business requiring significant startup capital",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the right way to find a good side hustle?",
        options: [
          "Choose whatever others are doing because they have already proven the concept",
          "Find the intersection of a skill you have, something others will pay for, and available time",
          "Only pursue side hustles that can become your main career",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Credit Basics (10) ---
  {
    id: "lib-cr-1416-01",
    title: "What Is Credit and Why Does It Matter?",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Credit is the ability to borrow money with the promise to repay it — and your credit history determines how much you can access and at what cost.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "credit-card",
    body: [
      "Credit is the system that allows people and businesses to borrow money now and repay it later. When you use a credit card, take a loan, or finance a purchase, you are using credit. Lenders extend credit based on their assessment of how likely you are to repay — this assessment is summarized in your credit score.",
      "Credit matters because it affects far more than just borrowing. Landlords check credit when deciding whether to rent to you. Employers in some industries check credit. Car insurance companies use credit in pricing policies. And when you need to borrow — for a car, a home, or an emergency — your credit score determines whether you qualify and at what interest rate.",
      "Building good credit is a long-term process that begins with small, responsible steps. Understanding how it works now — even before you have any credit — gives you a significant head start when you begin building your credit history as a young adult.",
    ],
    quiz: [
      {
        question: "What is credit?",
        options: [
          "Money you earn from working a job",
          "The ability to borrow money now with the promise to repay it later",
          "Money stored in a savings account",
        ],
        correctIndex: 1,
      },
      {
        question: "Besides borrowing, what else is affected by your credit history?",
        options: [
          "Only your ability to get a credit card",
          "Renting an apartment, employment in some fields, and insurance pricing",
          "Your school grades and academic record",
        ],
        correctIndex: 1,
      },
      {
        question: "When is the best time to start understanding how credit works?",
        options: [
          "Only after you turn 18 and can legally use credit",
          "As early as possible, even before you have any credit",
          "Only when you are ready to buy a house",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-02",
    title: "How Credit Scores Are Calculated",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A credit score is calculated from five specific factors — understanding them helps you build and protect a strong score.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "bar-chart-2",
    body: [
      "The FICO credit score — the most widely used model — ranges from 300 to 850 and is calculated from five factors with different weights: payment history (35%), credit utilization (30%), length of credit history (15%), credit mix (10%), and new credit inquiries (10%).",
      "Payment history is the most important factor: paying every bill on time is the single most powerful thing you can do for your credit score. Credit utilization is the percentage of available credit you are using — keeping this below 30% is ideal. Length of history rewards people who have managed credit responsibly over a long period.",
      "Credit mix refers to having different types of credit (credit card, auto loan, etc.), and new inquiries are requests by lenders to view your credit when you apply for new credit. Both have smaller impacts but matter at the margins. The takeaways are simple: pay on time, keep balances low, and avoid applying for too much credit at once.",
    ],
    quiz: [
      {
        question: "What is the most heavily weighted factor in a FICO credit score?",
        options: [
          "Length of credit history",
          "Payment history — paying every bill on time",
          "Credit utilization ratio",
        ],
        correctIndex: 1,
      },
      {
        question: "What does 'credit utilization' mean?",
        options: [
          "How many credit cards you own",
          "The percentage of your available credit you are currently using",
          "How frequently you apply for new credit",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the ideal credit utilization rate to maintain a strong score?",
        options: [
          "Using 100% of available credit monthly",
          "Below 30% of available credit",
          "Exactly 50% of available credit",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-03",
    title: "Credit Cards vs Debit Cards",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Understanding the distinct advantages and risks of each card type helps you make informed decisions about which to use.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "layers",
    body: [
      "Debit and credit cards look almost identical and are accepted in the same places — but they function very differently and each has distinct advantages and risks. Debit cards draw from your existing bank balance; credit cards borrow money you repay later. This fundamental difference drives all the other distinctions.",
      "Credit card advantages over debit: stronger fraud protection (it is easier to dispute credit charges), the ability to build your credit history, and potential rewards (cash back, points, or travel miles). Debit card advantages: you can only spend what you have (preventing debt), simplicity, and no risk of interest charges.",
      "The risk of credit cards is carrying a balance. Even a small balance left unpaid at month-end can accumulate significant interest over time. Used correctly — spending only what you can pay off monthly — credit cards are a powerful financial tool. Used carelessly, they become expensive debt that damages your credit score.",
    ],
    quiz: [
      {
        question: "What is one advantage credit cards have over debit cards for fraud protection?",
        options: [
          "Credit cards are harder to steal",
          "Credit card charges are easier to dispute and you are not immediately out of pocket",
          "Credit cards have built-in fraud prevention technology debit cards lack",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the primary risk of using a credit card?",
        options: [
          "Being charged an annual fee",
          "Carrying a balance that accumulates significant interest over time",
          "Having your card stolen more easily than a debit card",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the key rule for using a credit card as a powerful financial tool rather than expensive debt?",
        options: [
          "Always carry a small balance to build credit",
          "Only spend what you can pay off in full at the end of each billing cycle",
          "Use it only for large purchases over one hundred dollars",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-04",
    title: "The Danger of Minimum Payments",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Paying only the minimum on a credit card balance is one of the most expensive financial mistakes a person can make.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shield",
    body: [
      "Credit cards require you to pay a minimum payment each month — typically 1% to 2% of the balance plus interest, or a flat minimum like $25. Paying only this minimum gives the impression you are meeting your obligation. But paying only the minimum while carrying a balance means most of your payment goes toward interest, not reducing what you owe.",
      "A $1,000 balance on a credit card charging 24% interest, with only minimum payments, would take over 10 years to pay off and cost more than $1,700 in interest alone — more than the original balance. This is how a manageable debt becomes a financial burden that drags on for years.",
      "The rule is simple: pay your full statement balance every month. If you cannot afford to pay the full balance, you have charged more than you can repay — which means the credit card is being used beyond your financial means. The minimum payment is a safety net, not a payment strategy.",
    ],
    quiz: [
      {
        question: "Why is paying only the minimum on a credit card so expensive?",
        options: [
          "Most of the minimum payment goes toward reducing the balance",
          "Most of the minimum payment goes toward interest, leaving the balance nearly unchanged",
          "Credit card companies charge extra fees for minimum payers",
        ],
        correctIndex: 1,
      },
      {
        question: "What does a $1,000 balance at 24% interest cost over 10 years of minimum payments?",
        options: [
          "Just the original $1,000",
          "More than $1,700 in interest — more than the original balance",
          "About $100 in interest total",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the recommended monthly payment strategy for credit cards?",
        options: [
          "Pay the minimum plus $10 extra",
          "Pay exactly 50% of the balance monthly",
          "Pay the full statement balance every month",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-cr-1416-05",
    title: "Building Credit Before You Turn 18",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Starting your credit history early puts you years ahead when you need credit for cars, apartments, or major purchases.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "trending-up",
    body: [
      "Building a credit history before you turn 18 is possible through one main avenue: being added as an authorized user on a parent's credit card. This means the card's history appears on your credit report — including the card's age and payment history — without you needing to independently qualify for credit. If the parent has good credit habits, this benefits you significantly.",
      "Being an authorized user means you have a card in your name connected to the account, but the parent retains full financial responsibility. Using this card occasionally for small purchases and paying them back to the parent immediately gives you real transaction history without risk.",
      "When you turn 18, you can apply for a student or secured credit card in your own name. Having an established authorized user history makes this application far more likely to succeed and results in better terms. Starting your independent credit history with a head start dramatically improves your financial options as an adult.",
    ],
    quiz: [
      {
        question: "What is the main way to start building credit history before age 18?",
        options: [
          "Opening your own credit card at 16",
          "Being added as an authorized user on a parent's credit card",
          "Taking out a small personal loan",
        ],
        correctIndex: 1,
      },
      {
        question: "Who remains financially responsible on an account where a teen is an authorized user?",
        options: [
          "The teenager who uses the card",
          "The parent — they retain full financial responsibility",
          "Both the parent and teenager equally",
        ],
        correctIndex: 1,
      },
      {
        question: "How does being an authorized user help when you turn 18 and apply for your own credit?",
        options: [
          "The application fee is waived for authorized users",
          "Established authorized user history makes approval more likely and results in better terms",
          "Banks automatically approve all 18-year-olds for credit cards",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-06",
    title: "What Is a Secured Credit Card?",
    ageGroup: "14-16",
    category: "Basics",
    summary: "A secured credit card is the safest way for young adults with no credit history to start building one.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "lock",
    body: [
      "A secured credit card requires a cash deposit — typically $200 to $500 — which becomes the card's credit limit. If you deposit $300, you can charge up to $300 on the card. The deposit protects the lender, making it possible for people with no credit history to qualify. Your payment activity is reported to the credit bureaus just like a regular credit card.",
      "Using a secured card responsibly — making small purchases, paying the full balance monthly, and never missing a payment — builds your credit history effectively. After six to twelve months of responsible use, many issuers offer to upgrade to an unsecured card and return your deposit.",
      "The key is treating the secured card exactly like a regular credit card: only charge what you can pay off monthly, pay in full before the due date, and monitor the account regularly. The secured card is training wheels for credit — the habits you build on it carry directly into your adult credit life.",
    ],
    quiz: [
      {
        question: "What makes a secured credit card different from a regular credit card?",
        options: [
          "Secured cards can only be used at specific stores",
          "A secured card requires a cash deposit that becomes your credit limit",
          "Secured cards do not report to credit bureaus",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is a secured credit card safe for someone building credit for the first time?",
        options: [
          "The spending limit prevents debt beyond your deposited amount",
          "Interest is not charged on secured cards",
          "The bank guarantees no errors will appear on your credit report",
        ],
        correctIndex: 0,
      },
      {
        question: "What typically happens after six to twelve months of responsible secured card use?",
        options: [
          "The deposit is forfeited",
          "Many issuers offer to upgrade to an unsecured card and return your deposit",
          "The credit limit is permanently reduced",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-07",
    title: "How Interest Grows Debt Over Time",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Compound interest that works for you in savings works against you in debt — understanding both sides is essential.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "percent",
    body: [
      "Interest in debt works the opposite of interest in savings. In a savings account, compound interest grows your balance. In a debt account, compound interest grows what you owe. When you carry a credit card balance, interest is charged on the outstanding balance — and the next month, interest is charged on that larger amount, including the previous interest.",
      "At 24% annual interest, a $500 balance with no new charges and minimum payments grows steadily rather than shrinking. After six months of minimum payments, you might still owe close to the original amount despite having paid over $100. This is compound interest working against you.",
      "Visualizing this effect concretely motivates the discipline to avoid carrying balances. Before carrying any debt balance, ask: what will this actually cost me by the time it is paid off? Online debt calculators make this calculation simple and the answers are often alarming enough to change behavior.",
    ],
    quiz: [
      {
        question: "How does compound interest work differently in debt vs savings?",
        options: [
          "It works the same way in both — growing balances over time",
          "It grows your savings balance while also growing what you owe on debt",
          "It only applies to large amounts over $10,000",
        ],
        correctIndex: 1,
      },
      {
        question: "At 24% annual interest, what happens to a credit card balance with only minimum payments?",
        options: [
          "It decreases rapidly with each payment",
          "It grows or remains nearly the same despite payments going toward interest",
          "The interest rate decreases as you make payments",
        ],
        correctIndex: 1,
      },
      {
        question: "What tool can help you understand the true cost of carrying a debt balance?",
        options: [
          "A credit card rewards statement",
          "An online debt calculator showing total cost over time",
          "A savings account statement",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-08",
    title: "What Your Credit Report Shows",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Your credit report is a detailed history of your financial behavior — reviewing it regularly protects your financial reputation.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "book",
    body: [
      "A credit report is a detailed record of your borrowing and repayment history, compiled by three major credit bureaus: Equifax, Experian, and TransUnion. It shows every credit account you have opened, your payment history on each, current balances, credit limits, and any negative marks like late payments or collections.",
      "You are entitled to a free credit report from each bureau once per year through AnnualCreditReport.com — the official, government-authorized source. Reviewing these reports regularly lets you verify accuracy, spot potential identity theft, and understand exactly what lenders see when they evaluate you.",
      "Errors on credit reports are more common than people expect. A debt that was paid but still shows as outstanding, or an account you never opened, can damage your score unfairly. Disputing errors with the credit bureau is your legal right and they must investigate within 30 days. Keeping your report accurate is part of protecting your credit health.",
    ],
    quiz: [
      {
        question: "What three organizations compile credit reports?",
        options: [
          "The IRS, Federal Reserve, and Treasury",
          "Equifax, Experian, and TransUnion",
          "Visa, Mastercard, and American Express",
        ],
        correctIndex: 1,
      },
      {
        question: "Where can you access free credit reports from all three bureaus?",
        options: [
          "Your bank's website",
          "AnnualCreditReport.com — the government-authorized source",
          "Any credit card company's website",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do if you find an error on your credit report?",
        options: [
          "Accept it — errors cannot be changed once reported",
          "Dispute it with the credit bureau, which must investigate within 30 days",
          "Wait for it to fall off the report automatically",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-09",
    title: "Identity Theft and Your Credit",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Identity theft — where someone uses your personal information to open fraudulent accounts — can damage your credit seriously and take time to resolve.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shield",
    body: [
      "Identity theft occurs when someone steals your personal information — name, Social Security number, date of birth — and uses it to open credit accounts, take loans, or make purchases in your name. This creates a credit history full of accounts and debts you never incurred, often discovered only when you first apply for credit yourself.",
      "Young people are actually more vulnerable to certain forms of identity theft because their Social Security numbers are valuable (no existing credit history makes them easier to misuse) and because they may not check their credit reports regularly. Protecting your Social Security number — sharing it only when absolutely necessary — is the primary defense.",
      "If you discover fraudulent accounts on your credit report, the response steps are: place a fraud alert with the credit bureaus immediately, file a report at IdentityTheft.gov, contact each financial institution where fraudulent accounts were opened, and document everything carefully. This process takes time but is fully resolvable.",
    ],
    quiz: [
      {
        question: "What is identity theft?",
        options: [
          "When someone steals physical property from you",
          "When someone uses your personal information to open fraudulent accounts in your name",
          "When a bank makes an error on your account",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are young people particularly vulnerable to identity theft?",
        options: [
          "Young people spend more money than adults",
          "Their Social Security numbers are valuable and they may not check credit reports regularly",
          "Young people share passwords more freely",
        ],
        correctIndex: 1,
      },
      {
        question: "What should be your first step if you discover fraudulent accounts on your credit report?",
        options: [
          "Contact the police before doing anything else",
          "Place a fraud alert with the credit bureaus immediately",
          "Close all of your legitimate accounts",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cr-1416-10",
    title: "When Credit Is Helpful vs Harmful",
    ageGroup: "14-16",
    category: "Basics",
    summary: "Credit is a powerful tool when used appropriately — understanding when it helps and when it hurts guides every credit decision.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "compass",
    body: [
      "Credit is helpful when used for genuinely significant purchases that appreciate in value or that create lasting opportunity — a home purchase or a student loan for a degree with strong career prospects. In these cases, the long-term benefit of the purchase justifies the cost of borrowing. Credit is also helpful for building credit history and for fraud-protected spending paid off monthly.",
      "Credit becomes harmful when it is used to fund lifestyle expenses you cannot afford — dining out frequently, clothing, entertainment — because these purchases provide no lasting value while the interest accumulates. The combination of spending on perishable goods with long-term debt creates the most common form of financial stress young adults face.",
      "A simple test: if you need credit to afford something, ask whether you would be comfortable paying interest on it until it is paid off. For a home, yes — the home will still be there. For a meal or a concert ticket, probably not — the experience is gone but the debt remains. This test filters most poor credit decisions before they happen.",
    ],
    quiz: [
      {
        question: "When is using credit generally considered helpful?",
        options: [
          "For any purchase that feels important",
          "For significant purchases that appreciate or create lasting opportunity, paid off monthly",
          "For daily expenses like food and transportation",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes using credit for lifestyle expenses particularly problematic?",
        options: [
          "Lifestyle expenses are always more expensive than credit cards allow",
          "The purchases provide no lasting value while interest on the debt accumulates",
          "Credit cards are not accepted at most lifestyle stores",
        ],
        correctIndex: 1,
      },
      {
        question: "What simple test helps filter poor credit decisions?",
        options: [
          "Ask whether a friend would make the same purchase",
          "Ask whether you would be comfortable paying interest on this until it is fully paid",
          "Check whether the interest rate is below 10%",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Saving Strategies (10) ---
  {
    id: "lib-sv-1416-01",
    title: "Pay Yourself First: The Golden Rule of Saving",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Saving before spending — not after — is the foundational strategy behind virtually every successful savings story.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "dollar-sign",
    body: [
      "'Pay yourself first' means directing a portion of every paycheck or income source to savings before spending anything on lifestyle expenses. This reverses the common approach of spending throughout the month and saving whatever is left — which almost always results in nothing being saved because expenses expand to fill available income.",
      "The mechanics are straightforward: decide your savings percentage (10%, 15%, 20%), and transfer that amount to your savings account the moment income arrives. Set up an automatic transfer if possible so it happens without requiring a decision each time. Automation removes the temptation to spend what should be saved.",
      "People who pay themselves first consistently build savings even on modest incomes. People who save 'what is left' consistently fail to build savings even on comfortable incomes. The order of operations — save first, then spend — is the single most impactful change you can make to your financial behavior.",
    ],
    quiz: [
      {
        question: "What does 'pay yourself first' mean?",
        options: [
          "Buying yourself a reward with each paycheck",
          "Directing a portion of income to savings before any spending occurs",
          "Paying bills before entertainment expenses",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does the common approach of saving 'what is left' rarely work?",
        options: [
          "Because interest rates are too low to make savings worthwhile",
          "Because expenses naturally expand to consume available income",
          "Because banks require minimum deposits that are too high",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes automatic savings transfers effective?",
        options: [
          "They earn higher interest than manual transfers",
          "They remove the temptation and decision to spend what should be saved",
          "Banks reward automatic savers with lower fees",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-02",
    title: "Automating Your Savings",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Automated savings remove willpower from the equation — money goes to savings before you have a chance to spend it.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "zap",
    body: [
      "Automation is one of the most powerful tools in personal finance. When you set up an automatic transfer from your checking account to savings — triggered by payday — the saving happens without you thinking about it, deciding about it, or being tempted to redirect it. The money moves before you even notice it is there.",
      "To set up automatic savings: log into your bank's online banking or app, find the 'scheduled transfers' or 'automatic transfers' section, and create a recurring transfer from checking to savings for a fixed amount on a specific day (payday works well). Most banks complete this setup in under five minutes.",
      "Even a small automatic transfer — $10 or $20 per week — accumulates meaningfully over months and years. And unlike manual saving decisions, automated savings cannot be skipped in a moment of temptation. The automation handles the discipline so you do not have to rely on willpower every week.",
    ],
    quiz: [
      {
        question: "Why is automated saving more reliable than manual saving decisions?",
        options: [
          "Automated savings earn higher interest",
          "The saving happens before you can be tempted to spend that money",
          "Banks pay bonuses for automated savers",
        ],
        correctIndex: 1,
      },
      {
        question: "When should an automatic savings transfer ideally be scheduled?",
        options: [
          "On the last day of the month after all expenses are paid",
          "On payday, when income first arrives",
          "On a random day for maximum unpredictability",
        ],
        correctIndex: 1,
      },
      {
        question: "What does automation remove from the savings process?",
        options: [
          "The need for a bank account",
          "The weekly willpower required to choose saving over spending",
          "The interest earned on the savings",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-03",
    title: "Why Everyone Needs an Emergency Fund",
    ageGroup: "14-16",
    category: "Habits",
    summary: "An emergency fund is a financial safety net that prevents unexpected expenses from becoming financial crises.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shield",
    body: [
      "An emergency fund is money set aside specifically for unexpected, necessary expenses — a sudden medical cost, a broken phone needed for school, unexpected transportation expenses, or a sudden loss of income. Without an emergency fund, these events force you to either use credit (creating debt) or deplete savings meant for other goals.",
      "For teenagers, a starter emergency fund of $200 to $500 is a reasonable initial target. This amount covers most common unexpected expenses without being so large that saving it feels impossible. As your income grows in adulthood, the target increases to three to six months of living expenses.",
      "An emergency fund should be kept in a savings account — accessible within a day or two when needed, but separate from your regular spending money so it is not accidentally depleted. It is not an investment and it is not for non-emergencies. Its only job is to stand between you and financial crisis when life goes wrong.",
    ],
    quiz: [
      {
        question: "What is the purpose of an emergency fund?",
        options: [
          "To fund vacation and travel experiences",
          "To cover unexpected, necessary expenses without using credit or depleting other savings",
          "To earn the highest possible interest rate",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a reasonable starter emergency fund target for a teenager?",
        options: [
          "$10 to $20",
          "$200 to $500",
          "$10,000",
        ],
        correctIndex: 1,
      },
      {
        question: "Where should an emergency fund be kept?",
        options: [
          "In your everyday checking account for immediate access",
          "In a separate savings account — accessible but separate from spending money",
          "In a long-term investment account for maximum growth",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-04",
    title: "Small Daily Purchases That Add Up",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Frequent small purchases create some of the largest spending totals in many people's budgets without being noticed.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "coffee",
    body: [
      "A drink from Starbucks or a similar coffee shop might cost $6 to $8. If purchased five days per week, that totals $30 to $40 per week — or $1,500 to $2,000 per year. A fast food lunch several times per week, a snack here and there, and a streaming upgrade add up similarly. These are not individual problems; they are pattern problems.",
      "The lesson is not that you should never enjoy a coffee or a meal out — it is that habitual small purchases deserve the same intentional evaluation as larger ones. When you bring awareness to these patterns, you can make conscious choices about which ones provide genuine enjoyment and which are simply habits worth reconsidering.",
      "Many people who audit their small purchases discover two or three habits they would happily reduce without feeling deprived — and the cumulative savings fund something they actually care about more. Awareness is the first step; the reduction happens naturally when you connect the habit to its true cost.",
    ],
    quiz: [
      {
        question: "Why do small daily purchases become significant financial issues?",
        options: [
          "Small purchases are taxed at higher rates",
          "Their frequency creates large totals over time without feeling significant in the moment",
          "Small purchases always come with hidden fees",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the goal of evaluating small purchase habits?",
        options: [
          "Eliminating all enjoyable small purchases permanently",
          "Making conscious choices about which habits provide genuine value and which do not",
          "Spending as little as possible on all food and beverages",
        ],
        correctIndex: 1,
      },
      {
        question: "What does auditing small purchases often reveal?",
        options: [
          "That all small purchases are worth keeping",
          "Two or three habits you would happily reduce without feeling deprived",
          "That small purchases are always cheaper than large ones",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-05",
    title: "Saving for a Major Purchase",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Saving for a major purchase — like a laptop or a first car contribution — requires a structured plan and dedicated account.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "target",
    body: [
      "A major purchase is typically one that would take multiple months to save for at your current income level — a laptop, quality camera, a contribution toward a car, or significant travel. These purchases require a structured saving plan rather than simply hoping money accumulates.",
      "The structure is: define the target amount clearly, set a deadline or target date, divide the target by the weeks or months available, and set up a dedicated savings stream for this goal. Keeping this savings in a labeled account or bucket — 'laptop fund,' 'car fund' — maintains clarity and prevents you from redirecting the money.",
      "Accelerate the timeline by directing windfall income (gifts, tax refunds, bonuses from extra work) toward the goal rather than spending it. A $50 birthday gift directed entirely toward a $600 laptop fund represents almost 10% of the total. Windfalls are the most powerful accelerators for savings goals.",
    ],
    quiz: [
      {
        question: "What makes a purchase 'major' in terms of saving strategy?",
        options: [
          "Costing more than twenty dollars",
          "Requiring multiple months to save for at your current income",
          "Being made at a major retail chain",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should a major savings goal have a dedicated labeled account or bucket?",
        options: [
          "Labeled accounts earn higher interest rates",
          "It maintains clarity and prevents redirecting the money to other purposes",
          "Banks require labels on all savings accounts",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the most powerful way to accelerate progress toward a savings goal?",
        options: [
          "Reducing savings in other categories temporarily",
          "Directing windfall income — gifts, tax refunds, bonuses — entirely toward the goal",
          "Checking the balance more frequently",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-06",
    title: "High-Yield Savings: Making Your Money Work",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Moving savings to a high-yield account is one of the simplest improvements you can make — your money grows faster for the same effort.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "trending-up",
    body: [
      "If your savings are sitting in a standard bank savings account earning 0.01% to 0.05% interest, you are leaving money on the table. High-yield savings accounts at online banks typically offer 4% to 5% or more in annual interest — a difference that becomes significant as your balance grows.",
      "Moving savings to a high-yield account requires opening an account (usually online, fully digital, and taking about ten minutes), linking it to your existing checking account, and transferring your savings. Withdrawals back to your checking account typically take one to two business days.",
      "The trade-off for higher interest at an online bank is the absence of physical branches. For savings you are not accessing regularly, this is rarely a disadvantage. Keeping your checking account at your regular bank for everyday access while parking savings in a high-yield online account is a common and effective approach.",
    ],
    quiz: [
      {
        question: "What is a typical interest rate advantage of a high-yield savings account over a standard account?",
        options: [
          "About 0.5% more annually",
          "Often 4% to 5% vs 0.01% to 0.05% — dramatically more",
          "Exactly double the standard rate",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the main trade-off of banking with an online high-yield savings account?",
        options: [
          "Higher fees on all transactions",
          "No physical branches for in-person banking",
          "Interest is only paid annually instead of monthly",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a common effective approach for combining a regular bank and an online bank?",
        options: [
          "Keep all money at the online bank for maximum interest",
          "Keep checking at your regular bank for access and savings at the online bank for interest",
          "Alternate between both banks every month",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-07",
    title: "Why Starting to Save Early Matters",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Time is the most powerful ingredient in saving — starting at 15 instead of 25 makes a larger difference than most people realize.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "clock",
    body: [
      "The most powerful feature of compound interest is that it rewards time more than amount. Someone who saves $100 per month starting at 15 will accumulate significantly more by age 65 than someone who saves $300 per month starting at 35 — even though the later saver is putting in three times more money each month.",
      "This happens because of compounding: interest earned in early years generates its own interest, which generates more interest, creating exponential growth over long periods. The first ten years of contributions often generate more wealth than the next thirty years combined, because of how long those early dollars have to compound.",
      "You do not need to invest large amounts to benefit from this. Even small, consistent savings started now will compound into significant assets over decades. The most common financial regret among adults is not starting to save earlier. You have the opportunity — and the time advantage — right now.",
    ],
    quiz: [
      {
        question: "What does compound interest reward most powerfully?",
        options: [
          "Saving the largest possible amounts",
          "The amount of time money has to grow",
          "Keeping money in the most popular bank",
        ],
        correctIndex: 1,
      },
      {
        question: "Why do early savings contributions often generate more wealth than later ones?",
        options: [
          "Interest rates are higher for younger savers",
          "Early dollars have the longest time to compound, creating exponential growth",
          "Governments reward early savers with tax benefits",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the most common financial regret among adults about their younger years?",
        options: [
          "Saving too much and not spending enough",
          "Not starting to save earlier",
          "Choosing the wrong bank",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-08",
    title: "Saving as a Family Toward Shared Goals",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Family savings goals that include teenage contributions teach real financial responsibility and shared ownership.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "home",
    body: [
      "Some families save toward shared goals together — a family vacation, a household item, a community event. When teenagers contribute financially to these shared goals, the experience builds real savings habits and creates genuine investment in the outcome. Contributing even a modest amount creates a sense of ownership.",
      "If your family has shared savings goals, participating — even in small ways — teaches skills that matter: consistency, delayed gratification, collaborative planning, and the satisfaction of reaching a goal through collective effort. These are the same skills that make individuals financially successful.",
      "Contributing to family goals also builds an appreciation for costs that adults manage regularly. When you contribute $20 toward a vacation, you gain a clearer understanding of what vacations actually cost and the financial planning required to make them happen. This perspective shapes how you manage your own finances as an adult.",
    ],
    quiz: [
      {
        question: "What is one benefit of teenagers contributing financially to a family savings goal?",
        options: [
          "The family reaches the goal faster with no other benefit",
          "It builds real savings habits and creates a sense of ownership in the outcome",
          "Teenagers become exempt from helping with household chores",
        ],
        correctIndex: 1,
      },
      {
        question: "What do the skills learned from family savings goals — consistency, planning, delayed gratification — apply to?",
        options: [
          "Only family-related financial decisions",
          "Individual financial success throughout adult life",
          "Only collective or shared situations",
        ],
        correctIndex: 1,
      },
      {
        question: "What perspective does contributing to family goals give teenagers?",
        options: [
          "That adults make financial mistakes regularly",
          "A clearer understanding of what things actually cost and the planning required",
          "That family finances should be kept completely private",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-09",
    title: "Saving When Your Income Varies",
    ageGroup: "14-16",
    category: "Habits",
    summary: "A percentage-based savings approach works smoothly when income is irregular — you save proportionally regardless of the amount.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "layers",
    body: [
      "For many teenagers, income is irregular — some weeks bring more from work or odd jobs, others bring less. A fixed-dollar savings approach (save $20 every week) creates problems when income is low. A percentage-based approach (save 20% of everything you receive) scales automatically with whatever you earn.",
      "Twenty percent of a $50 paycheck is $10. Twenty percent of a $15 babysitting payment is $3. Both move money to savings in the right proportion without requiring you to decide how much to save in each instance. The rule makes the decision for you regardless of the income amount.",
      "This approach also means high-income weeks automatically build savings faster, while low-income weeks still contribute something. The consistency of the rule — always saving 20%, always — builds a reliable savings habit that is not vulnerable to the variability of your income.",
    ],
    quiz: [
      {
        question: "Why does a percentage-based savings approach work better than a fixed-dollar approach for irregular income?",
        options: [
          "Percentages are easier to calculate than fixed amounts",
          "It scales automatically so savings remain proportional regardless of income amount",
          "Percentage savers earn higher interest",
        ],
        correctIndex: 1,
      },
      {
        question: "If you save 20% of a $50 paycheck, how much goes to savings?",
        options: ["$5", "$10", "$20"],
        correctIndex: 1,
      },
      {
        question: "What happens to your savings during high-income weeks with a percentage approach?",
        options: [
          "Savings stay the same as low-income weeks",
          "Savings automatically grow faster, proportional to the higher income",
          "You can skip saving during high-income weeks as a reward",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-sv-1416-10",
    title: "Celebrating Savings Milestones",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Recognizing and celebrating savings milestones reinforces the behavior and maintains motivation over long savings journeys.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "award",
    body: [
      "Long savings goals — those taking months or years — can feel daunting and lose momentum without intermediate checkpoints. Breaking a goal into milestones and genuinely celebrating reaching each one is not a distraction from the goal; it is a strategy for reaching it. Positive reinforcement strengthens behavior.",
      "Milestones can be percentage-based (25% saved, halfway there, 75% done) or amount-based ($100 saved, $250, $500). When you reach a milestone, acknowledge it in a way that feels meaningful — tell someone who will appreciate it, do something enjoyable within your regular budget, or simply take a moment to reflect on the discipline it required.",
      "The celebration does not need to involve spending money and should never involve spending savings. The acknowledgment can be as simple as updating a visual tracker, marking the milestone on your calendar, or sharing your progress with a parent or friend. The goal is to make the journey rewarding, not just the destination.",
    ],
    quiz: [
      {
        question: "Why is celebrating savings milestones a strategy, not a distraction?",
        options: [
          "Celebrations make the goal reach itself",
          "Positive reinforcement strengthens the behavior and maintains momentum",
          "Milestones prove you no longer need to save",
        ],
        correctIndex: 1,
      },
      {
        question: "What should a savings milestone celebration never involve?",
        options: [
          "Telling a friend about your progress",
          "Spending money from your savings",
          "Updating a visual progress tracker",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the purpose of building rewards into a long savings journey?",
        options: [
          "To make the journey rewarding, not just the destination",
          "To slow down the savings process so it is not completed too quickly",
          "To test whether you really want to reach the goal",
        ],
        correctIndex: 0,
      },
    ],
  },

  // --- Online Money Safety (10) ---
  {
    id: "lib-oms-1416-01",
    title: "Scams That Target Teens Online",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Online scams are increasingly sophisticated and specifically target young people — recognizing common patterns keeps you protected.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shield",
    body: [
      "Young people are prime targets for online financial scams because scammers know teenagers are increasingly managing their own money while potentially lacking experience recognizing deception. Common scams targeting teens include: 'easy money' schemes promising large returns for small investments, fake social media giveaways, scholarship scams, and influencer impersonation scams.",
      "The most effective defense is a universal skepticism about anything that seems too good to be true. Legitimate opportunities do not require you to pay money upfront, share payment information to claim a prize, recruit friends to earn commissions, or keep the opportunity secret from your parents. Any combination of these is almost certainly a scam.",
      "Before engaging with any financial opportunity you find online, search the name of the company or offer plus the word 'scam' and review what appears. The internet has extensive records of known scams and people's experiences with them. This thirty-second check can prevent serious financial harm.",
    ],
    quiz: [
      {
        question: "What is a universal warning sign that something is likely a scam?",
        options: [
          "It requires a small amount of effort on your part",
          "It involves paying money upfront or sharing payment details to receive a prize",
          "It is offered by a company with a professional-looking website",
        ],
        correctIndex: 1,
      },
      {
        question: "What quick check can help you identify a known scam?",
        options: [
          "Ask the company for more information directly",
          "Search the company name plus 'scam' and review results",
          "Ask friends if they have heard of it",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are young people specifically targeted by online financial scams?",
        options: [
          "Scammers believe teenagers have more money than adults",
          "Young people are managing money independently while potentially lacking experience recognizing deception",
          "Teenagers are legally required to pay if they engage with any offer",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-02",
    title: "Safe Online Shopping Habits",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Safe online shopping requires checking a few key indicators every time — the consequences of skipping them can be costly.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "shopping-bag",
    body: [
      "Online shopping is convenient and often offers better prices than in-person retail — but it also carries risks that in-store shopping does not. Verifying the safety of an online store before entering payment information prevents most common online shopping losses.",
      "Key safety indicators: look for 'https' (not just 'http') at the beginning of the web address — the 's' indicates an encrypted connection. Look for a lock icon in the browser address bar. Check that the URL is spelled correctly and matches the legitimate company name exactly (scammers create near-identical fake websites with slightly different spellings). Read the return policy and verify contact information.",
      "For significant purchases, consider paying with a credit card rather than a debit card — credit cards offer stronger fraud protection and dispute rights. If you use a debit card and the site is fraudulent, the money is gone from your account directly; credit card disputes are typically resolved more easily and with no initial loss of funds.",
    ],
    quiz: [
      {
        question: "What does 'https' in a website address indicate?",
        options: [
          "The site is free to use",
          "The connection between your browser and the site is encrypted",
          "The site is government-approved",
        ],
        correctIndex: 1,
      },
      {
        question: "How do scammers create fraudulent shopping websites?",
        options: [
          "By using the exact same URL as legitimate sites",
          "By creating near-identical sites with slightly different URL spellings",
          "By hacking legitimate websites and adding fraudulent pages",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is a credit card preferable to a debit card for significant online purchases?",
        options: [
          "Credit cards always get discounts online",
          "Credit card disputes are easier and do not result in immediate loss of funds",
          "Debit cards are not accepted online",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-03",
    title: "How to Spot a Fake Website",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Fake websites designed to steal your information or money look increasingly convincing — knowing the warning signs is essential.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "globe",
    body: [
      "Fake websites — designed to impersonate legitimate businesses and steal your payment information or login credentials — have become sophisticated enough that they fool many experienced internet users. Recognizing the warning signs requires active attention rather than passive browsing.",
      "Warning signs of a fake website: the URL contains extra words or deliberate misspellings (amazon-deals.com instead of amazon.com); the site is reached through an email or social media link rather than a direct search; contact information is missing, vague, or lists only a generic email address; prices are dramatically below any legitimate source; and grammar or formatting errors appear throughout the site.",
      "The safest approach for major retailers is to never click through links in emails or social media — go directly to the website by typing the address yourself or using a trusted bookmark. This eliminates the most common path by which people reach fake websites.",
    ],
    quiz: [
      {
        question: "What is a warning sign in a URL that suggests a fake website?",
        options: [
          "The URL uses www. at the beginning",
          "Extra words or deliberate misspellings in the URL like 'amazon-deals.com'",
          "The URL contains the company's actual name",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the safest way to visit a major retailer's website?",
        options: [
          "Click the first search result that appears",
          "Click through links in promotional emails for convenience",
          "Type the address directly or use a trusted bookmark",
        ],
        correctIndex: 2,
      },
      {
        question: "What might dramatically below-market prices on a website indicate?",
        options: [
          "An exceptional sale that should be taken advantage of immediately",
          "A fake website designed to steal payment information",
          "A new company trying to build a customer base",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-04",
    title: "Protecting Your Payment Information Online",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Your payment information is valuable to criminals — treating it with the same care as a physical wallet protects you online.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "lock",
    body: [
      "Your payment information — card numbers, expiration dates, CVV codes, and billing addresses — is valuable to criminals and must be protected with the same care as physical cash. Careless handling of this information online can result in unauthorized charges, identity theft, and significant financial stress.",
      "Safe practices: only enter card information on sites you have verified as legitimate, using https connections. Never save payment information on a website you are unlikely to use regularly — the convenience of 'save for next time' is not worth the risk if the site is ever compromised. Use virtual card numbers when available — some banks offer these for online purchases, generating a temporary card number that limits exposure.",
      "Regularly review your card statements for small, unfamiliar charges — fraudsters sometimes test stolen cards with tiny amounts before making larger charges. Report any unauthorized charge immediately, regardless of the amount. Catching fraud early limits the damage significantly.",
    ],
    quiz: [
      {
        question: "Why should you avoid saving your payment information on websites you rarely use?",
        options: [
          "Saved information expires after 30 days",
          "If the site is ever compromised, your information could be stolen",
          "Banks charge extra fees for saved information",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a virtual card number?",
        options: [
          "A fake card number for testing websites",
          "A temporary card number some banks offer to limit exposure on online purchases",
          "A card that only works for virtual goods",
        ],
        correctIndex: 1,
      },
      {
        question: "Why do fraudsters sometimes make small test charges before larger ones?",
        options: [
          "Small charges are not noticed by banks",
          "They test whether stolen card information is valid before using it for larger fraud",
          "Small charges are not subject to dispute",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-05",
    title: "Gift Card Scams: How They Work",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Gift card payment requests are an almost universal indicator of a scam — legitimate businesses and government agencies never request them.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "gift",
    body: [
      "Gift card scams are among the most common and costly forms of fraud. The scam works like this: you receive a message (text, email, phone call, or social media message) claiming to be from a government agency, your school, a utility company, tech support, or even a friend or family member in an emergency. They claim you owe money or need to help someone urgently — and demand payment in gift cards.",
      "The reason scammers prefer gift cards is that they are virtually untraceable and non-refundable once the code is shared. Once you give someone a gift card code, the money is gone with essentially no recourse. The scammer immediately redeems the cards and disappears.",
      "The universal rule: no legitimate entity ever requests payment in gift cards. The IRS does not accept gift card payments. Schools do not. Utilities do not. Tech support companies do not. If anyone — regardless of who they claim to be — asks you to pay with gift cards, it is a scam. Hang up, do not respond, and tell an adult immediately.",
    ],
    quiz: [
      {
        question: "Why do scammers prefer gift cards as payment?",
        options: [
          "Gift cards are worth more than cash to scammers",
          "Gift cards are virtually untraceable and non-refundable once the code is shared",
          "Scammers can use gift cards to buy anything anywhere",
        ],
        correctIndex: 1,
      },
      {
        question: "Which of the following is a legitimate use of gift card payment?",
        options: [
          "Paying a claimed IRS debt over the phone",
          "Resolving an 'emergency' for a friend who messages you unexpectedly",
          "None — no legitimate entity requests gift card payments for debts",
        ],
        correctIndex: 2,
      },
      {
        question: "What should you do if someone demands payment in gift cards?",
        options: [
          "Pay quickly before the deadline they specify",
          "Buy just one card to test if the situation is real",
          "Hang up or stop responding and tell a trusted adult immediately",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-oms-1416-06",
    title: "Money Scams on Social Media",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Social media platforms are increasingly used by scammers — recognizing the most common schemes keeps your money safe.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "smartphone",
    body: [
      "Social media platforms have become common hunting grounds for financial scammers. Common social media scams include: fake giveaways by impersonators of celebrities or brands (requiring you to pay a 'shipping fee' to receive your prize), 'money flipping' schemes (send $50 and receive $500), investment scams promoted by fake influencers, and romantic scams where someone builds a relationship before requesting money.",
      "A key red flag is any social media account that asks you to send money through payment apps like Cash App or Venmo to receive more money back. This is almost always fraud. Legitimate businesses that owe you money do not pay through personal payment apps, and no legitimate investment opportunity requires a payment to receive a larger payment.",
      "Be suspicious of any account that contacted you first, is only a few weeks old, has very few followers relative to their apparent fame, or refuses a video call. And remember: scammers are expert actors who study psychology and patience — they are often willing to spend weeks building trust before making a request.",
    ],
    quiz: [
      {
        question: "What is the 'money flipping' scam?",
        options: [
          "A legitimate investment strategy for small amounts",
          "A fraud where you send money with a promise of receiving more back",
          "A bank policy for transferring money between accounts",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a red flag for a social media account that may be fraudulent?",
        options: [
          "The account has many followers and posts regularly",
          "A new account with few followers that contacted you first and offers unusual opportunities",
          "The account promotes products from well-known brands",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are some social media scammers willing to spend weeks building your trust?",
        options: [
          "They have no other way to occupy their time",
          "Because the eventual financial request becomes much more believable after a relationship has formed",
          "Scammers are required to wait a certain time before making requests",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-07",
    title: "Recognizing Phishing Emails and Texts",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Phishing messages impersonate trusted organizations to steal your login credentials or personal information.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "alert-circle",
    body: [
      "Phishing is a form of fraud where criminals send emails or text messages impersonating trusted organizations — your bank, your school, a government agency, or a popular service like Netflix or PayPal — to trick you into clicking a link and entering your login credentials or personal information. The fake page collects this information and sends it directly to the criminal.",
      "Warning signs of phishing: the message creates urgency ('your account will be suspended in 24 hours'), asks you to click a link to 'verify' information, contains generic greetings ('Dear Customer' instead of your name), comes from an email address that looks wrong or slightly misspelled, and includes a link that does not match the organization's actual website domain.",
      "The safe response to any suspicious message claiming to be from a financial institution or important account: do not click any links. Instead, navigate directly to the organization's website by typing the address yourself, log in, and check for any actual notifications there. If in doubt, call the organization's official customer service number — found on their website or on the back of your card.",
    ],
    quiz: [
      {
        question: "What is the goal of a phishing message?",
        options: [
          "To advertise a legitimate product or service",
          "To trick you into entering credentials or personal information on a fake page",
          "To inform you of a real account issue",
        ],
        correctIndex: 1,
      },
      {
        question: "What is one warning sign that an email might be phishing?",
        options: [
          "It addresses you by your full name",
          "It creates urgency, like threatening account suspension within 24 hours",
          "It comes from a company you recognize",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the safe response to a suspicious email claiming to be from your bank?",
        options: [
          "Click the link to check if it is real",
          "Reply to the email requesting more information",
          "Navigate directly to the bank's website yourself and log in to check for notifications",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "lib-oms-1416-08",
    title: "Strong Passwords for Financial Accounts",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Financial accounts protected by weak or reused passwords are vulnerable — strong, unique passwords are your first line of defense.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "lock",
    body: [
      "Weak or reused passwords are among the most common entry points for unauthorized access to financial accounts. When a password is reused across multiple accounts and one of those accounts is breached, criminals automatically test that password on banking, email, and other financial accounts — a process called 'credential stuffing.'",
      "A strong password for financial accounts should be: at least 12 to 16 characters, a mix of uppercase and lowercase letters, numbers, and symbols, unique to that specific account (not reused anywhere else), and not based on easily guessable information like your name, birthdate, or common words.",
      "Managing many unique, complex passwords is simplified by a password manager — an application that generates and stores strong passwords securely, requiring you to remember only one master password. Popular options include 1Password, Bitwarden, and others. Using a password manager makes strong, unique passwords practical for every account you have.",
    ],
    quiz: [
      {
        question: "What is 'credential stuffing'?",
        options: [
          "Adding extra security to your login credentials",
          "Using a breached password to automatically test login on other accounts",
          "Creating fake credentials for testing purposes",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes a password strong for financial accounts?",
        options: [
          "Using your name and birthdate for easy remembering",
          "At least 12-16 characters with mixed types, unique to that account",
          "Changing it every week regardless of complexity",
        ],
        correctIndex: 1,
      },
      {
        question: "What does a password manager do?",
        options: [
          "Automatically signs you in to any site without your knowledge",
          "Generates and stores strong unique passwords so you only need to remember one master password",
          "Shares your passwords securely with your bank",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-09",
    title: "Two-Factor Authentication: Extra Security",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Two-factor authentication adds a critical second layer of protection to your accounts, stopping most unauthorized access even when passwords are compromised.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "check-circle",
    body: [
      "Two-factor authentication (2FA) requires a second verification step after entering your password — typically a code sent to your phone, an authentication app code, or a biometric verification. Even if a criminal has your password, they cannot access your account without also controlling your phone or passing the second factor.",
      "For financial accounts — banking, payment apps, investment platforms — enabling 2FA should be non-negotiable. The few seconds it adds to each login are a tiny price for dramatically increased account security. Most major banks and financial services support 2FA; many now require it.",
      "Authenticator apps (like Google Authenticator or Authy) are more secure than SMS text codes because they cannot be intercepted through SIM-swapping attacks. For your most important accounts — banking, primary email, password manager — use an authenticator app rather than text message 2FA for maximum protection.",
    ],
    quiz: [
      {
        question: "What does two-factor authentication prevent?",
        options: [
          "It prevents you from ever being targeted by scammers",
          "Unauthorized account access even when a criminal has your password",
          "Your account being charged by legitimate vendors",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are authenticator app codes more secure than SMS text codes for 2FA?",
        options: [
          "They are free while SMS codes cost money",
          "They cannot be intercepted through phone number hijacking attacks",
          "Authenticator apps are endorsed by governments",
        ],
        correctIndex: 1,
      },
      {
        question: "For which accounts is enabling 2FA most important?",
        options: [
          "Only gaming and entertainment accounts",
          "Banking, payment apps, investment platforms, and your primary email",
          "2FA is optional and not particularly important for most accounts",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-oms-1416-10",
    title: "What to Do If You Have Been Scammed",
    ageGroup: "14-16",
    category: "Habits",
    summary: "Being scammed is not your fault — knowing the right steps to take immediately limits damage and may recover some losses.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "compass",
    body: [
      "If you realize you have been scammed — a fraudulent charge appeared, you sent money to a scammer, or your credentials were stolen — immediate action is essential. The speed of your response directly affects how much damage can be limited or reversed. Do not feel embarrassed — scams are engineered by professionals and affect millions of people of all ages.",
      "Immediate steps: contact your bank or card issuer immediately to report the fraud — they can freeze the affected account, dispute unauthorized charges, and issue replacement cards. If you shared login credentials, change your password for that account immediately and any other account using the same password. File a report at the FTC's consumer fraud site (ReportFraud.ftc.gov) for documentation.",
      "Recovery varies depending on how money was sent. Bank transfers and some credit card transactions can be reversed. Payments made via gift card codes or certain payment apps are typically irreversible. Learning which payment methods offer protection — and using those methods for significant transactions — is a practical defense against worst-case scenarios.",
    ],
    quiz: [
      {
        question: "What is the most important factor in limiting damage from a scam?",
        options: [
          "Keeping the scam private to avoid embarrassment",
          "The speed of your response — acting immediately limits damage",
          "Trying to recover money yourself before contacting anyone",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do immediately if your login credentials were stolen?",
        options: [
          "Wait and see if any damage occurs before acting",
          "Change your password on that account and any other account using the same password",
          "Close all of your accounts",
        ],
        correctIndex: 1,
      },
      {
        question: "Which payment method is most difficult to recover if sent to a scammer?",
        options: [
          "Credit card payments",
          "Bank wire transfers initiated by your bank",
          "Gift card codes or certain payment app transactions",
        ],
        correctIndex: 2,
      },
    ],
  },

  // --- Financial Goals (10) ---
  {
    id: "lib-fg-1416-01",
    title: "Short-Term, Medium-Term, and Long-Term Goals",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Financial goals span different time horizons — having all three types active simultaneously builds both progress and perspective.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "compass",
    body: [
      "Financial goals are categorized by time horizon: short-term (achievable within weeks to a few months), medium-term (one to three years), and long-term (five or more years). Most financially healthy people have goals active in all three categories simultaneously — quick wins motivate, medium goals build momentum, and long goals create a framework for major life decisions.",
      "For a teenager, short-term goals might include saving for a specific item, medium-term for a first car contribution or a significant experience, and long-term for college expenses or early investment contributions. Each category serves a different purpose and requires a different savings approach.",
      "Having goals across all three horizons prevents the common mistake of only thinking short-term — which leads to a pattern of buying whatever you want immediately — or only long-term — which leads to deferring all enjoyment indefinitely and eventually abandoning the long goal. Balance across horizons creates a sustainable financial life.",
    ],
    quiz: [
      {
        question: "What are the three time horizon categories of financial goals?",
        options: [
          "Daily, weekly, and monthly",
          "Short-term, medium-term, and long-term",
          "Needs, wants, and savings",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is having goals in all three time horizons simultaneously beneficial?",
        options: [
          "It requires saving three separate amounts which increases total savings",
          "Quick wins motivate, medium goals build momentum, and long goals provide a framework",
          "Banks offer better interest rates for customers with multiple goal types",
        ],
        correctIndex: 1,
      },
      {
        question: "What problem results from only having short-term goals?",
        options: [
          "You save too much and miss out on present enjoyment",
          "You fall into a pattern of buying whatever you want immediately with no larger plan",
          "Short-term goals are always too small to be meaningful",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-02",
    title: "Making Your Goals Specific and Measurable",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Vague goals stay wishes — specific, measurable goals with clear milestones become achievable plans.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "target",
    body: [
      "A goal is specific and measurable when it answers three questions: what exactly am I saving for, how much does it cost, and when do I want to have it? These three answers transform a vague intention into a concrete plan. Without them, you cannot calculate a weekly savings contribution or track meaningful progress.",
      "Compare 'I want to save for a concert' (vague) to 'I want to save $180 for concert tickets plus transportation by June 15th' (specific and measurable). The second version immediately tells you whether your current savings rate will get you there in time, and whether you need to adjust.",
      "Writing goals in this format also builds commitment. Research on goal-setting consistently shows that written, specific goals are significantly more likely to be achieved than mental notes or vague aspirations. The specificity creates a psychological contract with your future self.",
    ],
    quiz: [
      {
        question: "What three questions does a specific and measurable goal answer?",
        options: [
          "Why, who, and where",
          "What exactly, how much, and when",
          "How, why, and with whom",
        ],
        correctIndex: 1,
      },
      {
        question: "Which is a specific and measurable financial goal?",
        options: [
          "'I want to save for something nice'",
          "'I want to save $180 for concert tickets by June 15th'",
          "'I plan to spend less money soon'",
        ],
        correctIndex: 1,
      },
      {
        question: "What does research consistently show about written, specific goals compared to vague ones?",
        options: [
          "They are significantly more likely to be achieved",
          "They create unrealistic expectations that often lead to failure",
          "They perform about the same as vague aspirations",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "lib-fg-1416-03",
    title: "Saving for a Concert or Event Ticket",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Live events are meaningful experiences worth planning for financially rather than buying impulsively or foregoing entirely.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "star",
    body: [
      "A concert, festival, sporting event, or performance ticket can be one of the most memorable experiences of your teenage years — and they come with real costs: the ticket itself, transportation, food at the venue, merchandise, and sometimes additional fees. Planning for the full cost in advance makes the experience more enjoyable because there is no financial stress attached to it.",
      "When a concert is announced for an artist you love, immediately estimate the full cost: ticket (including service fees, which are typically 20% to 30% of face value), how you will get there, any food budget at the event. Then calculate how many weeks until the ticket goes on sale or the event date, and divide the total by that number for your weekly savings target.",
      "Setting a firm budget for the experience and sticking to it — including limiting merchandise to a pre-planned amount — keeps the event's total cost predictable. Events that exceed budget because of in-venue spending decisions create financial stress that lingers after the experience itself is over.",
    ],
    quiz: [
      {
        question: "What costs beyond the ticket price should you account for when planning for a concert?",
        options: [
          "Only the ticket price matters",
          "Transportation, food at the venue, merchandise, and service fees",
          "Only transportation costs",
        ],
        correctIndex: 1,
      },
      {
        question: "What are service fees on concert tickets and how much do they typically add?",
        options: [
          "Optional upgrades to better seats",
          "Additional charges from ticketing platforms, typically 20% to 30% of face value",
          "Fees that are always refundable if you attend",
        ],
        correctIndex: 1,
      },
      {
        question: "How does planning the full cost of an event in advance improve the experience?",
        options: [
          "It makes the event itself more exciting",
          "It eliminates financial stress so you can fully enjoy the experience",
          "It qualifies you for early access tickets",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-04",
    title: "Starting a Car Fund in Your Teens",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Starting a car fund years before you need a vehicle means you arrive at driving age with a meaningful contribution rather than starting from zero.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "truck",
    body: [
      "A first car is a significant expense that catches many young people off guard — not just the purchase price but insurance, registration, gas, and maintenance. Starting a dedicated car fund at 14 or 15, even contributing small amounts, means you arrive at driving age with a real head start rather than scrambling to finance everything.",
      "First cars do not need to be new or expensive — a reliable used vehicle in the $5,000 to $10,000 range is a common and practical starting point. If you begin saving $25 per week at 14, by the time you are 16 you will have over $2,500 — a meaningful contribution toward a vehicle or toward keeping insurance costs manageable.",
      "Beyond the vehicle itself, build knowledge about car costs before you need them: research what car insurance costs for a 16-year-old driver (it varies significantly by vehicle type), what basic maintenance involves, and how to evaluate a used car before buying. Financial preparation and knowledge together give you the best possible start as a driver.",
    ],
    quiz: [
      {
        question: "Beyond the purchase price, what ongoing costs come with owning a first car?",
        options: [
          "No additional costs beyond the purchase price",
          "Insurance, registration, gas, and maintenance",
          "Only gas and parking",
        ],
        correctIndex: 1,
      },
      {
        question: "If you save $25 per week starting at age 14, approximately how much will you have by age 16?",
        options: ["$500", "$1,200", "Over $2,500"],
        correctIndex: 2,
      },
      {
        question: "What is a practical price range for a reliable first used car?",
        options: [
          "$500 to $1,000",
          "$5,000 to $10,000",
          "$30,000 to $40,000",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-05",
    title: "College Savings: Every Dollar Counts",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Even modest savings toward college costs before you arrive reduces the debt you graduate with — compounding over time.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "book",
    body: [
      "College is expensive, and the combination of tuition, housing, meals, books, and personal expenses creates a financial reality that many students underestimate until they arrive. Savings built before college — even relatively modest amounts — reduce the amount you need to borrow, which directly reduces the debt you carry into adulthood.",
      "Every $1,000 you save before college is $1,000 you do not need to borrow. At typical student loan interest rates of 5% to 7%, borrowing $1,000 less and repaying it over ten years saves you significantly more than $1,000 in total cost. Small pre-college savings have an outsized positive impact on post-college financial life.",
      "If your family has a 529 college savings plan in your name, adding contributions is especially effective because 529 accounts grow tax-free for educational expenses. If not, a standard savings account dedicated to future education costs is still far better than saving nothing. Even $500 to $1,000 built before college demonstrates financial responsibility and awareness.",
    ],
    quiz: [
      {
        question: "How does saving $1,000 before college affect your post-college finances?",
        options: [
          "It has no significant impact on overall college costs",
          "It reduces borrowing by $1,000, saving significantly more in interest over the repayment period",
          "It qualifies you for more scholarship opportunities",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes a 529 college savings plan particularly effective?",
        options: [
          "It guarantees admission to certain colleges",
          "It grows tax-free when used for qualifying educational expenses",
          "It earns higher interest than any other account type",
        ],
        correctIndex: 1,
      },
      {
        question: "What message does having even modest savings before college send?",
        options: [
          "That you do not need any financial aid",
          "That you are financially responsible and aware of future costs",
          "That your family is wealthy",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-06",
    title: "Staying Motivated Toward Financial Goals",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Long financial goals require strategies to maintain motivation through months of saving toward a distant target.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "award",
    body: [
      "Financial goals that take months or years to achieve are inherently more difficult to maintain motivation for than short-term goals. The destination feels distant, progress feels slow, and present temptations can feel more compelling than a future reward. Building motivation strategies into your goal from the start prevents this momentum loss.",
      "Proven motivation techniques: keep a visual tracker updated regularly so progress is always visible; share your goal with one or two people who will encourage you (not pressure you); connect the goal to a deeper reason beyond the item itself — a car fund is really about freedom and responsibility; and celebrate milestones without touching the savings.",
      "Reconnect with your goal regularly — not just when you make a contribution but periodically as a check-in. Ask yourself: Am I still on track? Does this goal still matter to me? Is the target still the right amount? Goals that remain actively reviewed stay alive; goals that are set and forgotten almost always fail.",
    ],
    quiz: [
      {
        question: "Why are long-term financial goals harder to maintain motivation for than short-term ones?",
        options: [
          "Long-term goals are always too large to achieve",
          "The destination feels distant and present temptations feel more compelling",
          "Long-term goals always require more money than is available",
        ],
        correctIndex: 1,
      },
      {
        question: "What does connecting a goal to a deeper reason accomplish?",
        options: [
          "It increases the interest rate you earn on savings",
          "It makes the goal more meaningful and resilient when temptations arise",
          "It qualifies you for matching contributions from family members",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the difference between goals that survive long-term and goals that fail?",
        options: [
          "Goals with larger amounts always succeed",
          "Goals that are actively reviewed stay alive; those set and forgotten almost always fail",
          "Goals involving physical items always succeed over experience goals",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-07",
    title: "When to Update or Change Your Goals",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Changing or updating a financial goal is not failure — it is a mature response to changing priorities or circumstances.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "tool",
    body: [
      "Financial goals are made at a specific point in time based on your current priorities and knowledge. As time passes, priorities change, better information becomes available, and circumstances shift. Updating a goal to reflect these changes is not a failure — it is an act of good financial management.",
      "Common valid reasons to update a goal: you learned the item costs significantly more or less than estimated; your priorities shifted and you now want something different; a more important goal emerged that should take precedence; or the original timeline became unrealistic due to income changes.",
      "When changing a goal, take a moment to evaluate what you learned from the experience and transfer the savings appropriately. If you abandon a goal entirely, decide deliberately where the saved funds should go — another goal, emergency fund, or general savings. Never abandon savings without a conscious plan for what happens to the money.",
    ],
    quiz: [
      {
        question: "Is changing a financial goal a sign of failure?",
        options: [
          "Yes — original goals should always be followed through completely",
          "No — updating goals to reflect changing priorities is good financial management",
          "Only if you change a goal more than once",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a valid reason to update a savings goal?",
        options: [
          "The goal is becoming achievable too quickly",
          "A more important goal emerged that should take priority",
          "You found the goal too easy to save for",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you do with accumulated savings when you abandon a goal?",
        options: [
          "Spend it as a reward for the effort made",
          "Decide deliberately where it should go — another goal, emergency fund, or general savings",
          "Return it to whoever gave it to you",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-08",
    title: "Goals vs Wishes: Knowing the Difference",
    ageGroup: "14-16",
    category: "Planning",
    summary: "A goal has a plan — a wish does not. The difference between the two determines which one actually happens.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "compass",
    body: [
      "Many people confuse wishes with goals. A wish is 'I would love to have a professional camera someday.' A goal is 'I will save $600 for a mirrorless camera by March, contributing $25 per week from my job earnings.' Both involve the same item — but only the second one will actually result in getting the camera.",
      "The difference is actionability. A goal has a specific target, a concrete timeline, and a defined contribution plan. You can look at a goal on any given week and know whether you are on track. A wish has none of these — it relies on hoping circumstances will align rather than actively creating them.",
      "When you identify something you genuinely want, spend the ten minutes it takes to convert it from a wish to a goal: research the actual price, set a target date, calculate the weekly contribution needed, and write it down. This conversion process is where dreams become plans and plans become realities.",
    ],
    quiz: [
      {
        question: "What distinguishes a financial goal from a wish?",
        options: [
          "Goals involve more expensive items than wishes",
          "A goal has a specific target, timeline, and defined contribution plan",
          "Wishes are always unrealistic while goals are always achievable",
        ],
        correctIndex: 1,
      },
      {
        question: "Why can you look at a goal on any given week and know if you are on track?",
        options: [
          "Because goals always have bank account tracking built in",
          "Because the target, timeline, and contribution plan give you measurable benchmarks",
          "Because goals are always achieved exactly on schedule",
        ],
        correctIndex: 1,
      },
      {
        question: "What converts a wish into a goal?",
        options: [
          "Simply wanting it more strongly",
          "Researching the actual price, setting a date, calculating contributions, and writing it down",
          "Asking others to help you save for it",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-09",
    title: "Sharing Goals With People Who Support You",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Sharing your financial goals with supportive people creates accountability and encouragement that dramatically improves follow-through.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "users",
    body: [
      "Research on goal achievement consistently finds that telling another person about your goal increases the probability of achieving it — if that person is genuinely supportive. The psychological mechanism is accountability: knowing someone is aware of your goal and its timeline creates a social motivation to follow through that purely internal goals do not have.",
      "The key qualifier is 'genuinely supportive.' Sharing a savings goal with someone who will mock it, pressure you to spend the money instead, or be indifferent provides no benefit. Choose one or two people who will offer encouragement, ask about your progress with genuine interest, and celebrate your milestones with you.",
      "You do not need to publicize your goals broadly — in fact, broadcasting goals widely can sometimes reduce motivation by giving you the feeling of accomplishment from the announcement without the actual work. One or two trusted people who will check in genuinely is more valuable than many followers who will forget immediately.",
    ],
    quiz: [
      {
        question: "How does sharing a financial goal with a supportive person improve your chances of achieving it?",
        options: [
          "The other person takes financial responsibility for your success",
          "It creates social accountability that motivates follow-through",
          "Sharing always increases the interest rate you earn on savings",
        ],
        correctIndex: 1,
      },
      {
        question: "What quality makes someone a useful person to share a financial goal with?",
        options: [
          "They have achieved many financial goals themselves",
          "They are genuinely supportive and will encourage and check in on your progress",
          "They have a higher income than you",
        ],
        correctIndex: 1,
      },
      {
        question: "Why can broadly announcing goals to many people sometimes reduce motivation?",
        options: [
          "Too many people tracking you creates pressure that is counterproductive",
          "The feeling of accomplishment from the announcement substitutes for actually doing the work",
          "People who hear your goal will try to compete with you",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-fg-1416-10",
    title: "Celebrating Every Step Forward",
    ageGroup: "14-16",
    category: "Planning",
    summary: "Recognizing your financial progress — at every stage, not just the finish line — builds the habit and momentum that carries you through long goals.",
    durationMin: 4,
    rewardCents: 100,
    iconName: "check-circle",
    body: [
      "Financial progress deserves acknowledgment at every stage, not just at the moment a goal is completed. A mindset that only celebrates completion — ignoring the months of consistent work that led there — misses the most important thing: the habits being built along the way. Celebrating intermediate progress reinforces those habits.",
      "Celebration does not need to involve money or reward spending. Acknowledging a milestone in your journal, updating a visual tracker, sharing your progress with someone who cares, or simply taking five minutes to reflect on the discipline it required are all meaningful acknowledgments that cost nothing.",
      "The goal of celebration is to associate financial discipline with positive feelings — making the process itself feel rewarding rather than just the outcome. When the process feels rewarding, it becomes something you do naturally rather than something you force yourself to do. That shift is how lasting financial habits are built.",
    ],
    quiz: [
      {
        question: "Why is celebrating intermediate progress important, not just the final completion?",
        options: [
          "Intermediate celebrations are legally required by banks",
          "It reinforces the habits being built during the process, not just the outcome",
          "Only celebrating completion demotivates because goals take too long",
        ],
        correctIndex: 1,
      },
      {
        question: "What are examples of meaningful celebrations that do not involve spending savings?",
        options: [
          "Only celebrations involving spending count as real rewards",
          "Journaling, updating a visual tracker, sharing progress, or taking a moment to reflect",
          "Celebrations must always involve purchasing something as a reward",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the ultimate goal of building positive associations with financial discipline?",
        options: [
          "Making the process feel rewarding so it becomes natural rather than forced",
          "Rewarding yourself every time you save a dollar",
          "Proving to others that you are financially responsible",
        ],
        correctIndex: 0,
      },
    ],
  },

  // ==========================================================
  // AGE GROUP: 16–18
  // ==========================================================

  // --- Investing Basics (10) ---
  {
    id: "lib-inv-1618-01",
    title: "What Investing Is and Why It Matters",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Investing is putting money to work so it grows over time — and starting in your teens gives you a decades-long advantage.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "trending-up",
    body: [
      "Investing means deploying your money into assets — stocks, bonds, funds — that have the potential to grow in value over time. Unlike saving, which preserves money with modest interest, investing exposes money to the potential for significantly higher returns over longer periods. The trade-off is that investments can also lose value in the short term.",
      "Investing matters because of inflation — the general rise in prices over time. Money sitting in a low-yield savings account loses purchasing power as prices rise. Investing in assets that grow faster than inflation is how people build real wealth over decades. For someone starting in their teens, the time advantage is extraordinary.",
      "You do not need large amounts to start investing. Many platforms allow investments starting with as little as $1 or $5 through fractional shares — where you buy a portion of a single share rather than a whole one. The habit of investing consistently, regardless of the amount, is more important than the initial sum.",
      "The psychological barrier to investing is often more significant than the financial one. Many beginners worry about choosing the wrong investment or losing money, so they delay starting entirely — which is itself a costly decision. Historically, the US stock market has recovered from every major downturn and delivered positive long-term returns. The best investment decision you can make right now is simply to begin, even with a small amount, and commit to adding regularly over time.",
    ],
    quiz: [
      {
        question: "What is the main difference between saving and investing?",
        options: [
          "Saving is illegal while investing is legal",
          "Saving preserves money with modest interest; investing has potential for higher growth but some risk of loss",
          "Investing is safer than saving because banks can fail",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is inflation a reason to invest rather than just save?",
        options: [
          "Inflation makes savings accounts pay higher interest",
          "Money in low-yield accounts loses purchasing power as prices rise over time",
          "Investing is required by law to combat inflation",
        ],
        correctIndex: 1,
      },
      {
        question: "What are fractional shares?",
        options: [
          "Shares that are partially broken and therefore cheaper",
          "The ability to buy a portion of a single share for a small investment amount",
          "Shares that only pay half of their normal dividend",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-02",
    title: "How Stocks Work",
    ageGroup: "16-18",
    category: "Planning",
    summary: "A stock represents partial ownership of a company — understanding this basic concept makes all investing clearer.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "bar-chart-2",
    body: [
      "When a company needs to raise money to grow, it can sell ownership stakes to the public in the form of shares of stock. When you buy a share, you own a tiny fraction of that company. If the company grows and becomes more valuable, your share becomes worth more. If it struggles, your share becomes worth less.",
      "Stock prices change constantly based on how investors collectively assess the company's current value and future prospects. Good news — strong earnings, new products, market expansion — typically raises the price. Bad news — declining profits, legal problems, industry disruption — typically lowers it.",
      "Individual stocks are higher risk than diversified investments because you are betting on one company's performance. If that company does poorly, your investment can lose significant value quickly. This is why most financial advisors recommend diversified investments — owning many stocks across many companies — rather than concentrating money in a few individual stocks.",
      "Stock prices fluctuate constantly based on what investors collectively believe a company is worth — not necessarily what it actually is worth right now. This creates both risk and opportunity. When strong companies temporarily trade at lower prices due to market fear or economic downturns, long-term investors who stay calm and hold their positions tend to be rewarded. Understanding that short-term price drops are normal and do not represent permanent loss helps you make decisions based on evidence rather than emotion.",
    ],
    quiz: [
      {
        question: "What does owning a share of stock mean?",
        options: [
          "You have lent money to the company",
          "You own a tiny fraction of that company",
          "You are guaranteed a fixed payment quarterly",
        ],
        correctIndex: 1,
      },
      {
        question: "What typically causes a company's stock price to rise?",
        options: [
          "The stock market index going up on that day",
          "Positive news like strong earnings or product expansion",
          "The company paying its employees higher salaries",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is investing in individual stocks higher risk than diversified investments?",
        options: [
          "Individual stocks cannot be sold once purchased",
          "You are concentrated in one company, so poor performance significantly hurts your investment",
          "Individual stocks are not covered by FDIC insurance",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-03",
    title: "Mutual Funds and ETFs Explained",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Mutual funds and ETFs allow you to invest in hundreds of companies at once, spreading risk across a broad portfolio.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "pie-chart",
    body: [
      "A mutual fund pools money from many investors and uses it to buy a diversified collection of stocks, bonds, or other assets. An ETF (Exchange-Traded Fund) works similarly but trades throughout the day like an individual stock. Both provide instant diversification — your investment is spread across many companies rather than concentrated in one.",
      "The main advantage of funds over individual stocks is risk reduction through diversification. When you own a fund that holds 500 companies, one company's poor performance has a minimal impact on your overall investment. The fund rises and falls based on the collective performance of all its holdings.",
      "ETFs are particularly popular for beginning investors because they often have very low expense ratios (the annual fee charged for managing the fund) — sometimes as low as 0.03% per year — and can be purchased for the price of one share or as fractional shares. An ETF tracking the S&P 500 gives you exposure to the 500 largest US companies in one investment.",
      "The cost difference between actively managed funds and index-tracking ETFs compounds dramatically over decades. A fund charging 1% annually costs approximately 0,000 more over 30 years on a 0,000 initial investment compared to one charging 0.03% — without delivering better returns on average. For most investors, low-cost index ETFs provide better long-term outcomes than paying for active management. Checking the expense ratio before investing in any fund is one of the highest-leverage decisions you can make.",
    ],
    quiz: [
      {
        question: "What does a mutual fund or ETF provide that an individual stock does not?",
        options: [
          "Guaranteed positive returns",
          "Instant diversification across many companies in one investment",
          "Higher returns with no additional risk",
        ],
        correctIndex: 1,
      },
      {
        question: "What is an expense ratio?",
        options: [
          "The ratio of expenses paid by employees of the fund",
          "The annual fee charged to investors for managing the fund",
          "The ratio of the fund's gains to its losses",
        ],
        correctIndex: 1,
      },
      {
        question: "What does an S&P 500 ETF give you exposure to?",
        options: [
          "The 500 most popular consumer products",
          "The 500 largest publicly traded companies in the United States",
          "500 government bonds",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-04",
    title: "The Power of Compound Interest in Investing",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Compound growth in investments is exponential, not linear — small early investments become dramatically large over decades.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "zap",
    body: [
      "Compound growth means that investment returns generate their own returns. If your portfolio earns 8% in year one and you reinvest those gains, in year two you earn 8% on a larger base — including last year's gains. This effect accelerates over time, creating exponential rather than linear growth.",
      "The difference in final outcomes between starting at 18 and starting at 28 investing the same monthly amount is staggering. Investing $200 per month starting at 18 with a 7% annual return produces over $1.1 million by age 65. Starting the same contribution at 28 produces about $566,000 by age 65 — about half as much, despite contributing for only 10 fewer years at the start.",
      "This is why the most powerful financial advice consistently focuses on starting early rather than starting with more money. The time horizon is the primary determinant of wealth accumulation through compounding. Every year you delay is a year's worth of compounding lost that can never be recovered.",
      "The critical insight behind compounding is that waiting has a permanent cost that cannot be recovered. If you invest ,000 at age 18 and never add another dollar, it grows to roughly 17,000 by age 65 at a 9% average return. If you wait until age 28 to make the same single investment, it grows to only about 9,000 — less than half, despite only a 10-year difference at the start. This asymmetry between early and late investing is why financial educators consistently emphasize starting as soon as possible, even with very small amounts.",
    ],
    quiz: [
      {
        question: "What makes compound investment growth exponential rather than linear?",
        options: [
          "Investment returns are paid out twice per year",
          "Returns generate their own returns in subsequent years, accelerating growth",
          "Banks double interest rates on large balances",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does starting at 18 instead of 28 with the same monthly investment produce roughly twice as much wealth by age 65?",
        options: [
          "Younger investors receive preferential tax treatment",
          "Those extra 10 years of compounding have a disproportionately large impact",
          "Investment returns are higher when you are younger",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the primary determinant of wealth accumulation through compounding?",
        options: [
          "The amount invested per month",
          "The time horizon — how long the money has to grow",
          "The specific investments chosen",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-05",
    title: "Risk vs Reward in Investing",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Every investment involves a trade-off between potential return and risk — understanding this trade-off guides every investment decision.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "In investing, risk and potential return are directly related — higher potential returns come with higher risk of loss, and lower-risk investments offer lower potential returns. This is not a flaw in the system; it is a fundamental feature. Understanding where an investment sits on the risk-return spectrum is essential before committing money to it.",
      "Common investments ordered from lower to higher risk: savings accounts and CDs (very low risk, low return), government bonds (low risk, modest return), diversified stock index funds (moderate risk, historically strong long-term return), individual stocks (higher risk, variable return), and speculative assets like cryptocurrency or penny stocks (very high risk, highly variable return).",
      "For young investors, the general guidance is to accept more risk because time is available to recover from losses. Short-term volatility matters much less when you have 30 to 40 years for the portfolio to grow. The appropriate risk level also depends on what the money is for — money needed within five years should be in lower-risk investments regardless of age.",
      "Managing risk is not the same as avoiding risk. Investors who put everything in savings accounts to stay safe face the near-certain risk of inflation slowly eroding their purchasing power. A well-diversified portfolio — spread across different asset classes, industries, and geographies — does not eliminate risk but reduces the impact of any single bad outcome. The appropriate level of risk in your portfolio depends on your timeline: money you will not need for 20 or more years can tolerate more short-term volatility than money you will need in 2 years.",
    ],
    quiz: [
      {
        question: "What is the fundamental relationship between risk and return in investing?",
        options: [
          "Lower risk always produces higher returns",
          "Higher potential returns come with higher risk of loss",
          "Risk and return are unrelated to each other",
        ],
        correctIndex: 1,
      },
      {
        question: "Why can young investors generally accept more investment risk than older investors?",
        options: [
          "Young investors are legally required to invest in high-risk assets",
          "They have time to recover from losses before needing the money",
          "Young investors have more money to invest initially",
        ],
        correctIndex: 1,
      },
      {
        question: "Money needed within five years should be kept in:",
        options: [
          "High-risk investments for maximum growth",
          "Lower-risk investments regardless of the investor's age",
          "Individual stocks of well-known companies",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-06",
    title: "Starting to Invest With a Small Amount",
    ageGroup: "16-18",
    category: "Planning",
    summary: "The barrier to starting investing has never been lower — you can begin with as little as a few dollars and build from there.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "dollar-sign",
    body: [
      "The idea that investing requires significant wealth is outdated. Modern brokerage platforms allow investments with no minimum balance requirements, fractional shares enable purchasing partial stocks for as little as $1, and commission-free trading means no fees erode small investments. The practical barrier to starting is near zero.",
      "Opening a brokerage account at 18 takes about fifteen minutes online. Minors can open custodial accounts with a parent — accounts managed by an adult until the minor comes of age. UTMA (Uniform Transfers to Minors Act) and UGMA accounts serve this purpose. Some platforms also offer Roth IRA custodial accounts specifically for teen earners.",
      "Starting with a small amount and investing consistently — contributing $25 or $50 per month — builds both a portfolio and an investing habit. The habit is the more valuable asset. People who start investing at 17 with small amounts almost always continue investing throughout their lives. Those who wait for a 'right time' or 'enough money' often never start.",
      "Automating your investments removes the temptation to skip months when spending feels tight. Setting up a recurring transfer of even 0 or 5 per week directly into an investment account means investing happens automatically without requiring a decision each time. Over a year, 5 per week is ,300 invested — a meaningful start. The consistency of automated investing also smooths out market timing risk through dollar-cost averaging: you buy more shares when prices are low and fewer when prices are high, reducing your average cost per share over time.",
    ],
    quiz: [
      {
        question: "What has eliminated the practical barrier to starting to invest with small amounts?",
        options: [
          "Government subsidies for young investors",
          "No-minimum accounts, fractional shares, and commission-free trading",
          "Banks now require all accounts to include an investment component",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a custodial investment account?",
        options: [
          "An account managed by a financial advisor",
          "An investment account held in a minor's name and managed by an adult until the minor comes of age",
          "An account that only holds government bonds",
        ],
        correctIndex: 1,
      },
      {
        question: "Beyond portfolio growth, what is the more valuable asset built by starting to invest early?",
        options: [
          "A relationship with a professional financial advisor",
          "The habit of consistent investing that typically continues throughout life",
          "Knowledge of specific investment strategies",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-07",
    title: "Index Funds: The Simple Long-Term Strategy",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Index funds provide broad market exposure at minimal cost — and they outperform most actively managed investments over long periods.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "layers",
    body: [
      "An index fund is a type of mutual fund or ETF that tracks a market index — like the S&P 500 — by holding all or most of the same stocks in the same proportions. Because it simply mirrors the index rather than trying to beat it, index funds require minimal management and charge very low fees — often 0.03% to 0.10% annually.",
      "The power of index funds is well-documented: over 10 to 15-year periods, the large majority of actively managed funds (run by professional stock pickers charging higher fees) underperform their comparable index funds. This is why legendary investors including Warren Buffett have publicly recommended simple index fund investing for most individual investors.",
      "A simple, low-cost investment strategy for a young investor: open a Roth IRA, contribute what you can afford regularly, and invest in a total market index fund or S&P 500 index fund. This approach, maintained consistently over decades, has historically produced strong wealth accumulation with minimal effort and minimal fees.",
      "Index investing is not just a strategy for beginners — it is the approach recommended by Warren Buffett for most investors, including in his instructions for his own estate. Academic research consistently shows that over 10-to-20-year periods, the majority of actively managed funds underperform their benchmark index after fees. Choosing simplicity is not a sign of unsophistication; it is evidence-based decision-making. A single total-market index fund held consistently across decades is a financial strategy that has outperformed most professional investment managers.",
    ],
    quiz: [
      {
        question: "What does an index fund do?",
        options: [
          "Actively picks stocks to beat the market",
          "Tracks a market index by holding the same investments in the same proportions",
          "Invests only in government bonds",
        ],
        correctIndex: 1,
      },
      {
        question: "Why do index funds typically outperform actively managed funds over long periods?",
        options: [
          "Index funds are guaranteed by the government",
          "Lower fees and the difficulty professional stock pickers have consistently beating the market",
          "Index funds are always invested in the most profitable companies",
        ],
        correctIndex: 1,
      },
      {
        question: "What simple investing strategy have prominent investors recommended for most individual investors?",
        options: [
          "Actively trading individual stocks based on news",
          "Consistent investment in low-cost total market or S&P 500 index funds",
          "Keeping all money in high-yield savings accounts",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-08",
    title: "Investing Apps Built for Beginners",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Modern investing apps make getting started simple — but choosing the right one requires understanding what each offers and charges.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "smartphone",
    body: [
      "Several investing platforms are designed specifically for accessibility and simplicity, making them practical entry points for new investors. Fidelity, Schwab, and Vanguard are traditional brokerages with strong reputations, low costs, and comprehensive resources. They are well-suited for Roth IRA accounts and long-term investing.",
      "Before choosing a platform, verify: whether it charges commissions on trades (most now do not), what the minimum account balance is (many have no minimum), what investment options are available, and whether it supports the account type you want (Roth IRA vs standard brokerage). Avoid platforms that promote complex trading strategies, high-risk options, or frequent trading — these are not appropriate for beginning investors building long-term wealth.",
      "Be cautious of platforms designed to gamify trading — making investing feel like a game with notifications, streaks, and in-app achievements. These designs encourage frequent trading, which is associated with poorer long-term outcomes compared to consistent, low-frequency investing in diversified funds.",
      "When evaluating any investing platform, prioritize security and regulatory standing over features and interface design. Legitimate brokerages are registered with FINRA and insured by SIPC up to 00,000 per account — meaning your investments are protected if the brokerage fails, though not from market losses. Before depositing money, verify the platform registration status on FINRA BrokerCheck. Platforms that promise guaranteed returns, pressure quick decisions, or are not registered with financial regulators are red flags regardless of how professional they appear.",
    ],
    quiz: [
      {
        question: "What should you verify before choosing an investing platform?",
        options: [
          "Which celebrities are using the platform",
          "Commission structure, minimum balance, investment options, and supported account types",
          "The color scheme and app rating",
        ],
        correctIndex: 1,
      },
      {
        question: "What type of investing platform should beginning investors avoid?",
        options: [
          "Platforms that offer index fund investments",
          "Platforms that gamify trading and encourage frequent buying and selling",
          "Platforms that charge no commissions",
        ],
        correctIndex: 1,
      },
      {
        question: "What does research show about frequent trading compared to consistent, low-frequency investing?",
        options: [
          "Frequent trading consistently produces better long-term outcomes",
          "Frequent trading is associated with poorer long-term outcomes",
          "Both approaches produce identical results over time",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-09",
    title: "Why Time in the Market Beats Timing the Market",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Trying to predict market movements consistently fails — staying invested through ups and downs produces better results.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "clock",
    body: [
      "'Time in the market beats timing the market' is one of the most evidence-backed principles in investing. Market timing means trying to buy before markets rise and sell before they fall. While it sounds appealing in theory, research consistently shows that professional investors cannot do this reliably — and individual investors do even worse at it.",
      "The problem with market timing is that missing just a few of the market's best days dramatically reduces long-term returns. A study covering the 30 years from 1993 to 2022 found that investors who stayed fully invested earned more than twice as much as those who missed the 30 best trading days — and the best days are impossible to predict in advance.",
      "The practical implication is simple: invest consistently regardless of market conditions, do not panic and sell during market downturns, and do not wait for the 'right time' to start. The best time to start investing was yesterday; the second best time is now. Staying invested through volatility is the discipline that produces long-term wealth.",
      "Legendary investors including Peter Lynch and Warren Buffett have repeatedly emphasized that missing just a handful of the market best days — which often occur during volatile, fearful periods — destroys long-term returns. An investor who stayed fully invested in the S&P 500 for 20 years ending in 2022 earned significantly more than one who missed just the 10 best trading days. Those best days typically happen when markets are most uncertain, which is precisely when anxious investors are most tempted to exit. Recognizing that your emotional response to volatility is your greatest investment risk — not the market itself — is a defining insight of experienced investors.",
    ],
    quiz: [
      {
        question: "What does 'time in the market beats timing the market' mean?",
        options: [
          "Investing for exactly the right amount of time is more important than when you start",
          "Staying consistently invested produces better results than trying to predict market movements",
          "The time of day you place trades affects your returns",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens to long-term returns if an investor misses the market's best days?",
        options: [
          "Missing a few days has no meaningful impact over 30 years",
          "Returns are dramatically reduced — missing just 30 best days can cut returns by more than half",
          "Returns increase because you avoided some volatile periods",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the practical investment discipline that produces long-term wealth?",
        options: [
          "Actively moving money in and out of markets based on news",
          "Staying consistently invested through market volatility without panic selling",
          "Selling investments whenever the market drops more than 5%",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-inv-1618-10",
    title: "Dividends: Getting Paid to Own Stock",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Dividends are cash payments made to shareholders — reinvesting them accelerates compounding and long-term portfolio growth.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "award",
    body: [
      "A dividend is a payment made by a company to its shareholders, typically quarterly, representing a share of the company's profits. Not all stocks pay dividends — growth-focused companies often reinvest all profits back into expansion. Established, profitable companies in stable industries — utilities, consumer staples, financials — are more likely to pay regular dividends.",
      "Dividend investing appeals to many investors because it provides income from investments that does not require selling shares. Each quarter, cash arrives in your account simply from holding the stock. For retirement investors, dividends can become a meaningful income stream. For younger investors, the better approach is typically to reinvest dividends — using the cash to buy more shares — which accelerates compounding.",
      "Most brokerages offer DRIP — Dividend Reinvestment Plans — which automatically reinvest dividends into additional shares. This automation ensures every dollar of dividend income immediately goes back to work generating future dividends and growth, requiring no action from you.",
      "Dividend reinvestment accelerates the compounding effect significantly. Many brokerages offer DRIPs (Dividend Reinvestment Plans) that automatically use dividend payments to purchase additional fractional shares, often commission-free. A ,000 investment in a stock yielding 3% annually generates 50 in dividends. Reinvested, those dividends buy more shares that generate their own dividends the following year. Over 30 years, this reinvestment effect can more than double the value of a dividend-paying investment compared to taking dividends as cash.",
    ],
    quiz: [
      {
        question: "What is a dividend?",
        options: [
          "A fee charged by the brokerage for holding stocks",
          "A cash payment made by a company to shareholders from its profits",
          "The difference between a stock's purchase price and current price",
        ],
        correctIndex: 1,
      },
      {
        question: "What is typically the better approach to dividends for young investors?",
        options: [
          "Spending dividend income on current needs",
          "Reinvesting dividends to buy more shares and accelerate compounding",
          "Saving dividends in a separate cash account",
        ],
        correctIndex: 1,
      },
      {
        question: "What does DRIP stand for and what does it do?",
        options: [
          "Daily Return Investment Plan — it tracks returns daily",
          "Dividend Reinvestment Plan — it automatically reinvests dividends into additional shares",
          "Diversified Risk Investment Portfolio — it spreads investments automatically",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Credit and Debt (10) ---
  {
    id: "lib-cd-1618-01",
    title: "Understanding Annual Percentage Rate (APR)",
    ageGroup: "16-18",
    category: "Basics",
    summary: "APR is the true annual cost of borrowing, including interest and fees — comparing APRs reveals the real difference between credit products.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "percent",
    body: [
      "APR — Annual Percentage Rate — is the yearly cost of borrowing money, expressed as a percentage. It includes both the interest rate and any associated fees, making it a more complete measure of borrowing cost than the interest rate alone. When comparing credit cards, loans, or any borrowing product, always compare APRs — they tell the full story.",
      "Credit card APRs range widely — from about 15% for prime borrowers to over 30% for those with limited or poor credit history. Even at 20% APR, a $500 balance not paid off in full for a year costs $100 in interest — 20% of the borrowed amount. At 30%, the same scenario costs $150. The difference between APRs has real financial consequences.",
      "Variable APR means the rate can change based on market interest rates (usually tied to the federal funds rate). Fixed APR stays the same. Most credit cards have variable APRs. When interest rates rise generally, variable credit card rates rise too — making existing balances more expensive to carry.",
      "APR comparisons only work accurately when comparing the same type of borrowing. Credit card APRs, mortgage APRs, auto loan APRs, and payday loan APRs are calculated differently and serve different purposes. A 399% APR payday loan may sound extreme, but if you borrow 00 for 2 weeks, you pay 5 — which feels manageable until you renew it repeatedly. When evaluating any loan offer, calculate the total dollar amount you will repay, not just the rate. The question is always: how many dollars am I paying to borrow this many dollars?",
    ],
    quiz: [
      {
        question: "Why is APR a more complete measure of borrowing cost than the interest rate alone?",
        options: [
          "APR includes fees in addition to the interest rate",
          "APR only applies to annual borrowing, not monthly",
          "APR is set by the government while interest rates are not",
        ],
        correctIndex: 0,
      },
      {
        question: "At 20% APR, how much does a $500 balance left unpaid for a year cost in interest?",
        options: ["$10", "$50", "$100"],
        correctIndex: 2,
      },
      {
        question: "What is a variable APR on a credit card?",
        options: [
          "A rate that the card holder can negotiate annually",
          "A rate that changes based on market interest rates",
          "A rate that varies by the type of purchase made",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-02",
    title: "How Credit Card Interest Accumulates",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Understanding exactly how credit card interest is calculated shows why small balances become expensive fast.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "trending-up",
    body: [
      "Credit card interest is calculated daily, not monthly. The daily periodic rate is your APR divided by 365. At 24% APR, the daily rate is approximately 0.066%. Each day you carry a balance, that percentage is applied to the outstanding amount. This daily compounding is why balances grow faster than people expect when not paid in full.",
      "The interest-free grace period — typically 21 to 25 days after your billing cycle closes — is the window during which you can pay your full statement balance without any interest being charged. This grace period disappears completely once you carry a balance from one month to the next. At that point, interest begins accruing from the first day of every new purchase, even purchases made during the current billing period.",
      "Understanding this mechanism makes the 'pay in full monthly' rule clearly logical: paying in full preserves your grace period, prevents all interest charges, and keeps the credit card from being a source of debt. It is the single variable that determines whether a credit card helps or hurts your finances.",
      "Minimum payments are mathematically designed to keep you in debt for years. On a ,000 balance at 22% APR, making only the minimum payment of approximately 0 per month means paying for over 10 years and spending roughly ,200 in interest — more than the original balance. Increasing that monthly payment to 50 reduces the payoff timeline to under 2 years and cuts total interest to about 50. The difference between paying the minimum and paying meaningfully more is the difference between debt controlling your finances and you controlling your debt.",
    ],
    quiz: [
      {
        question: "How is credit card interest calculated — daily or monthly?",
        options: [
          "Monthly, on the statement closing date",
          "Daily, applying a daily periodic rate each day you carry a balance",
          "Annually, at the end of each calendar year",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the interest-free grace period on a credit card?",
        options: [
          "The time after you call the bank and ask for a grace period",
          "The window to pay your full balance after billing closes without any interest being charged",
          "A period when the credit card has no APR",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens to your grace period once you carry a balance from one month to the next?",
        options: [
          "It extends to 30 days as a penalty",
          "It disappears — interest starts accruing immediately on all balances and new purchases",
          "Nothing — the grace period always remains",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-03",
    title: "Good Debt vs Bad Debt",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Not all debt is equally harmful — understanding which debt serves your future and which merely funds present consumption shapes wise borrowing decisions.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "layers",
    body: [
      "Good debt is borrowing that funds something likely to increase in value or substantially improve your earning potential — a mortgage on a property that will appreciate, or a student loan for a degree leading to strong career income. The key characteristic is that the borrowed money creates an asset or capability worth more than its cost over time.",
      "Bad debt is borrowing to fund consumption — lifestyle purchases, entertainment, clothing, restaurant meals — things that are consumed immediately and provide no lasting financial return. The borrowed amount must still be repaid with interest even after the experience or item is gone, leaving you with debt but nothing of lasting value.",
      "The distinction is not absolute — some situations blur the categories. A modest student loan for a degree with strong earning potential is typically good debt; enormous student loans for a degree with poor career prospects may not be. Evaluating the return on borrowed money — what you get versus what the borrowing costs — is the right analytical framework for any debt decision.",
      "The distinction between good and bad debt also depends on the interest rate and your personal circumstances. Student loan debt at 5% funding a degree in a field with strong employment outcomes looks different from the same amount borrowed for a degree with limited job prospects. A mortgage at 4% on a home in a growing market is different from one at 8% on a depreciating asset. No debt category is universally good or bad — what matters is whether the expected return justifiably exceeds the guaranteed cost of the interest you will pay.",
    ],
    quiz: [
      {
        question: "What characterizes 'good debt'?",
        options: [
          "Any debt with a low interest rate",
          "Debt that funds something likely to increase in value or substantially improve earning potential",
          "Debt that requires the smallest minimum payment",
        ],
        correctIndex: 1,
      },
      {
        question: "What makes lifestyle debt — like credit card balances for dining or entertainment — 'bad debt'?",
        options: [
          "The items purchased are often overpriced",
          "The consumption is gone but the debt with interest remains",
          "Banks charge higher rates on lifestyle purchases",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the right framework for evaluating any debt decision?",
        options: [
          "Whether the monthly payment feels affordable",
          "Evaluating the return on borrowed money — what you gain versus what the borrowing costs",
          "Whether a friend has taken on the same type of debt",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-04",
    title: "What You Should Know About Student Loans",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Student loans can enable valuable education, but understanding their full cost and terms before borrowing prevents long-term financial difficulty.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "Student loans fund education costs that income and savings cannot cover. Federal student loans (from the government) generally have lower interest rates, more flexible repayment options, and access to income-driven repayment and forgiveness programs. Private student loans (from banks and lenders) typically have higher rates and fewer protections. Always exhaust federal options before considering private loans.",
      "The true cost of a student loan is significantly more than the borrowed amount due to interest. A $30,000 federal loan at 6.5% interest paid over 10 years costs about $40,500 in total — $10,500 more than borrowed. Understanding this before signing makes the borrowing decision more informed.",
      "A useful benchmark: the total amount you borrow for your degree should not exceed your anticipated starting annual salary in your field. Borrowing $60,000 for a degree in a field where entry-level pay is $40,000 creates a debt-to-income situation that is very difficult to manage. Research career salaries in your field before committing to loan amounts.",
      "Income-driven repayment plans can make federal student loans manageable for borrowers with lower incomes after graduation. Plans like SAVE and IBR cap monthly payments at a percentage of your discretionary income — sometimes as low as 5% — and forgive any remaining balance after 10 to 25 years depending on the plan and your employment sector. Pursuing Public Service Loan Forgiveness if you plan to work in government or nonprofit roles can eliminate remaining federal debt after just 10 years of qualifying payments. Understanding these options before signing loan documents is essential — they significantly change the risk calculation of how much to borrow.",
    ],
    quiz: [
      {
        question: "What is an important difference between federal and private student loans?",
        options: [
          "Federal loans are always larger than private loans",
          "Federal loans have lower rates, more protections, and flexible repayment options",
          "Private loans are guaranteed by the government",
        ],
        correctIndex: 1,
      },
      {
        question: "A $30,000 loan at 6.5% over 10 years costs approximately how much in total?",
        options: ["$30,000", "$40,500", "$60,000"],
        correctIndex: 1,
      },
      {
        question: "What is a useful borrowing benchmark for student loans?",
        options: [
          "Borrow as much as the government will approve",
          "Total borrowing should not exceed your anticipated starting annual salary in your field",
          "Borrow the maximum so you never have to work during school",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-05",
    title: "Getting Your First Credit Card Right",
    ageGroup: "16-18",
    category: "Basics",
    summary: "The habits you establish with your first credit card shape your relationship with credit for years — starting correctly matters.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "credit-card",
    body: [
      "Your first credit card is a training ground for credit management habits that will follow you for years. Starting with good habits is dramatically easier than building bad habits and trying to reverse them later. The critical habits to establish from day one: charge only what you can pay in full each month, pay on or before the due date without exception, and monitor your statement regularly for errors.",
      "For a first credit card, look for: no annual fee (avoid paying for a card while learning), a low credit limit (which limits potential damage from mistakes), no rewards program complexity (simplicity is more important than optimization at this stage), and a card from a reputable issuer with accessible customer service.",
      "Treat the credit card like a debit card: before every charge, verify the purchase is in your current budget and that you have the money in your checking account to cover it. The credit card is a payment method, not a source of funds. This mental model prevents the most common credit card mistakes.",
      "Your credit utilization ratio — the percentage of your credit limit that you are using — is the second most important factor in your credit score after payment history. Most credit scoring models prefer utilization below 30%, and scores improve further below 10%. If your credit limit is 00, keeping your balance below 0 when the statement closes maximizes your score benefit. You can spend more during the month and simply pay it off before the statement date, ensuring the reported balance stays low. Treating your credit card as a tool for building credit history rather than as additional spending power is the mindset that leads to long-term financial health.",
    ],
    quiz: [
      {
        question: "What is the most critical habit to establish from your first credit card?",
        options: [
          "Maximizing rewards on every purchase",
          "Charging only what you can pay in full each month and paying on time without exception",
          "Keeping the card for emergencies only",
        ],
        correctIndex: 1,
      },
      {
        question: "What features should you look for in a first credit card?",
        options: [
          "The highest possible credit limit and best rewards program",
          "No annual fee, a low credit limit, and simplicity",
          "The card with the lowest interest rate in case you carry a balance",
        ],
        correctIndex: 1,
      },
      {
        question: "What mental model helps prevent common first credit card mistakes?",
        options: [
          "Treating the credit card as a source of extra funds",
          "Treating the credit card exactly like a debit card — only charging what is already in your budget",
          "Treating the credit card as an emergency fund",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-06",
    title: "Strategies for Paying Off Debt",
    ageGroup: "16-18",
    category: "Basics",
    summary: "If you have multiple debts, a structured payoff strategy minimizes total interest paid or maximizes motivational momentum.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "target",
    body: [
      "Paying off multiple debts simultaneously requires a strategy — otherwise, spreading small extra payments across all debts reduces the speed of progress. Two primary strategies exist: the debt snowball and the debt avalanche. Both work by making minimum payments on all debts except one, which receives all extra available payment.",
      "The debt avalanche directs extra payments to the debt with the highest interest rate first, regardless of balance size. This minimizes the total interest paid over the repayment period — it is mathematically optimal. The debt snowball directs extra payments to the smallest balance first, regardless of interest rate, which creates fast wins that motivate continued effort.",
      "The mathematically best strategy is the avalanche; the psychologically effective strategy for some people is the snowball. The best strategy is the one you will actually follow consistently. If the snowball's quick wins keep you motivated, the slightly higher total cost is worth the consistency it buys.",
      "Debt payoff strategies work best when combined with a firm commitment to not adding new debt. Paying down a credit card while continuing to charge new purchases negates all progress. A temporary freeze on discretionary spending — sometimes called a spending fast — can dramatically accelerate payoff timelines by directing every available dollar at the debt. Even a 60-to-90-day intensive payoff period can eliminate a significant portion of small-to-medium balances, creating momentum that makes the remaining debt feel more manageable. The emotional victory of eliminating a balance entirely is a powerful motivator for continuing with the next one.",
    ],
    quiz: [
      {
        question: "What does the debt avalanche strategy prioritize?",
        options: [
          "Paying off the smallest balance first",
          "Paying off the highest interest rate debt first",
          "Paying equal amounts to all debts simultaneously",
        ],
        correctIndex: 1,
      },
      {
        question: "What does the debt snowball strategy prioritize?",
        options: [
          "The debt with the highest balance",
          "The debt with the lowest balance first to create motivating quick wins",
          "The debt with the highest interest rate",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the best debt payoff strategy overall?",
        options: [
          "Always the avalanche because it saves the most money",
          "The strategy you will actually follow consistently",
          "Always the snowball because motivation matters most",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-07",
    title: "The Snowball vs Avalanche Payoff Methods",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Understanding both debt payoff methods in detail helps you choose the right approach for your personality and financial situation.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "zap",
    body: [
      "The snowball method: list all debts from smallest to largest balance. Pay minimums on everything. Direct all extra money to the smallest balance. When it is paid off, roll that payment to the next smallest. The 'snowball' grows as paid-off debts add their payment amounts to the next target. The reward is frequent 'wins' — fully paid accounts.",
      "The avalanche method: list all debts from highest to lowest interest rate. Pay minimums on everything. Direct all extra money to the highest-rate debt. When it is paid off, roll the payment to the next highest rate. The reward is mathematically less total interest paid — often hundreds to thousands of dollars saved compared to the snowball approach on the same debts.",
      "In practice, choosing between them depends on your psychology. If you have several small debts that could be eliminated in weeks or a few months with the snowball, the motivational momentum may be worth the slightly higher total cost. If your highest-rate debt is also your smallest, both methods point to the same target. Analyze your specific debts before deciding.",
      "Research in behavioral economics shows that the snowball method produces better real-world outcomes for most people, even though the avalanche is mathematically superior. The reason is that motivation and consistency are more important than optimization in debt repayment. If the avalanche method requires you to stare at slowly declining high-balance loans for years without a clear win, you are more likely to abandon the plan. Choosing the method you will actually stick to is more important than choosing the method that saves the most in theory. Some coaches recommend a hybrid: start with snowball to build momentum, then switch to avalanche once the habit of aggressive repayment is established.",
    ],
    quiz: [
      {
        question: "How does the snowball method order debts for payoff?",
        options: [
          "From highest to lowest interest rate",
          "From smallest to largest balance",
          "From oldest to newest account",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the mathematical advantage of the avalanche over the snowball?",
        options: [
          "It pays off debts faster in all situations",
          "It minimizes total interest paid by targeting the highest rate debt first",
          "It is always recommended by financial advisors",
        ],
        correctIndex: 1,
      },
      {
        question: "What situation makes the snowball method particularly valuable despite its higher cost?",
        options: [
          "When all debts have the same interest rate",
          "When motivational wins from quick eliminations are needed to maintain consistency",
          "When income is very high and cost differences are irrelevant",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-08",
    title: "The Hidden Risk of Co-Signing a Loan",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Co-signing a loan makes you equally responsible for the debt — if the other person does not pay, the lender comes to you.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "shield",
    body: [
      "Co-signing a loan means legally guaranteeing someone else's debt. If they miss payments or default, the lender can pursue you — reporting the missed payments on your credit report, garnishing your wages, or taking legal action. Co-signing is not a gesture of support; it is taking on the legal and financial liability of the full debt.",
      "Young adults are sometimes asked to co-sign for friends or family members who cannot qualify for a loan on their own — which itself is a signal worth examining. If a lender has determined someone cannot be trusted to repay the loan independently, why would you believe they will repay it with you on the hook?",
      "If you feel compelled to help someone financially, a direct gift of whatever amount you can afford is financially safer than co-signing — with a gift, your exposure is limited to what you give. With a co-signature, your exposure is the entire loan plus any collection costs. The risks of co-signing almost always outweigh the benefits for the co-signer.",
      "Before co-signing, request and review the borrower complete financial picture — income, existing debts, and their history of meeting financial commitments. Have an honest conversation about what happens if they cannot pay: how long you can cover payments before your own finances are affected, and what you would need to do to protect your credit. Courts have ruled repeatedly that verbal agreements about co-signed debt are unenforceable. If you do co-sign, request that the lender notify you immediately of any missed payment — many do not do this automatically — so you can intervene before your credit is damaged.",
    ],
    quiz: [
      {
        question: "What does co-signing a loan legally obligate you to do?",
        options: [
          "Monitor the borrower's payments and remind them to pay",
          "Repay the full debt if the primary borrower defaults",
          "Split the loan payments 50/50 with the borrower",
        ],
        correctIndex: 1,
      },
      {
        question: "What does a lender's refusal to give someone a loan without a co-signer signal?",
        options: [
          "The loan amount is too large for one person",
          "The lender has determined the borrower is a credit risk",
          "The borrower needs to establish identity",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a financially safer alternative to co-signing if you want to help someone?",
        options: [
          "Co-signing but making them sign a personal contract to repay you",
          "Giving them a direct gift of what you can afford, limiting your exposure to that amount",
          "Paying off their existing debts to improve their credit score",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-09",
    title: "How Debt Affects Your Future Finances",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Debt carried into adulthood constrains financial choices — understanding the long-term impact motivates responsible credit behavior now.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "Debt has a compounding negative effect on future financial choices. Each debt payment you make is money that cannot go toward savings, investing, housing, or other life goals. A person carrying $500 per month in minimum debt payments starts every month with $500 less available for building their future than a debt-free peer with the same income.",
      "High debt levels also constrain major life decisions. Significant debt reduces the loan amount you qualify for when buying a home, limits your ability to leave a job you dislike for a better opportunity, and creates financial stress that affects relationships and wellbeing. The financial effects of debt are rarely contained to the financial domain.",
      "Conversely, entering adulthood with no debt — or minimal, well-managed debt — and even modest savings creates extraordinary optionality. You can take career risks, handle emergencies without crisis, and build wealth from the starting line rather than digging out first. The contrast between these two starting positions typically widens significantly over the first decade of adult life.",
      "The debt-to-income ratio (DTI) is the metric lenders use most often when evaluating loan applications. It is calculated by dividing your total monthly debt payments by your gross monthly income. A DTI above 43% makes it difficult to qualify for a mortgage; above 50%, most lenders will decline applications outright. A young adult carrying 00 per month in student loan and car payments on a ,000 monthly income has a 13% DTI and strong borrowing capacity. Understanding your DTI before major financial decisions helps you see objectively how current debt limits future options.",
    ],
    quiz: [
      {
        question: "How does carrying monthly debt payments affect your ability to build wealth?",
        options: [
          "Debt payments have no effect on wealth building",
          "Each debt payment is money that cannot go toward savings and investments",
          "Debt payments are tax-deductible and ultimately beneficial",
        ],
        correctIndex: 1,
      },
      {
        question: "How does high debt affect major life decisions?",
        options: [
          "It has no effect on non-financial decisions",
          "It constrains loan qualification, job flexibility, and creates stress that extends to relationships",
          "It only affects credit card decisions",
        ],
        correctIndex: 1,
      },
      {
        question: "What advantage does entering adulthood debt-free with modest savings provide?",
        options: [
          "Guaranteed higher income than peers",
          "Extraordinary optionality — freedom to take risks, handle emergencies, and build wealth immediately",
          "Exemption from paying student loans",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cd-1618-10",
    title: "Rebuilding Credit After Financial Setbacks",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Credit damage is not permanent — consistent, patient effort rebuilds a strong credit profile over time.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "trending-up",
    body: [
      "Financial setbacks happen — a missed payment, a collection account, a period of financial difficulty. These events damage credit scores, sometimes significantly. But credit damage is not permanent. Credit bureaus report most negative items for seven years, after which they fall off automatically. In the meantime, positive new behavior gradually improves the score.",
      "Rebuilding credit follows a clear path: pay every current bill on time without exception, reduce balances on any credit cards below 30% utilization, and consider a secured credit card to build a new track record of responsible use. These actions positively influence the most important credit score factors: payment history (35%) and utilization (30%).",
      "Progress is slow and requires patience — a significantly damaged score typically takes one to two years of consistent positive behavior to improve meaningfully. Do not let the slow progress discourage consistency; the improvement is happening even when it is not immediately visible in the score. Every on-time payment strengthens the foundation.",
      "Time is the most powerful tool in credit recovery. Most negative items — late payments, collections, charge-offs — remain on your credit report for 7 years but decrease in impact as they age. A collection account from 5 years ago affects your score far less than a 6-month-old late payment. Credit scoring models are designed to reward recent, consistent positive behavior more heavily than old negative behavior. Checking your credit reports for free at annualcreditreport.com allows you to verify that negative items are accurate and that they are being removed on schedule — errors are more common than most people realize.",
    ],
    quiz: [
      {
        question: "How long do most negative items remain on a credit report?",
        options: [
          "Permanently — they never fall off",
          "Seven years, after which they are removed automatically",
          "Only 30 days",
        ],
        correctIndex: 1,
      },
      {
        question: "What are the first steps to rebuilding credit after damage?",
        options: [
          "Open as many new credit accounts as possible",
          "Pay every current bill on time and reduce credit card balances below 30% utilization",
          "Dispute all negative items regardless of accuracy",
        ],
        correctIndex: 1,
      },
      {
        question: "How long does meaningful credit score improvement typically take after significant damage?",
        options: [
          "About two to three weeks",
          "One to two years of consistent positive behavior",
          "Immediately upon paying off any outstanding debt",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Taxes and Paychecks (10) ---
  {
    id: "lib-tax-1618-01",
    title: "How Income Taxes Work in the US",
    ageGroup: "16-18",
    category: "Basics",
    summary: "The US income tax system uses progressive tax brackets — understanding how they work prevents common misconceptions.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "dollar-sign",
    body: [
      "The United States uses a progressive income tax system, meaning higher income is taxed at higher rates — but only the income within each bracket is taxed at that bracket's rate. A common misconception is that earning more can result in earning less after taxes — this is mathematically impossible with a marginal tax system. Only the income in the higher bracket is taxed at the higher rate.",
      "For example, if the 10% bracket covers $0 to $11,000 and the 12% bracket covers $11,001 to $44,725, someone earning $20,000 pays 10% on the first $11,000 ($1,100) and 12% on the remaining $9,000 ($1,080) — a total of $2,180. This person is 'in the 12% bracket' but pays an effective rate of about 10.9%.",
      "Understanding marginal vs effective tax rates clarifies decisions about income. Your marginal rate is the rate on the next dollar you earn. Your effective rate is the average rate across all your income. Most decisions — like whether to take on extra work — should be evaluated using the marginal rate, not the effective rate.",
      "A common misconception is that earning more money can put you in a higher bracket and result in lower take-home pay. This cannot happen in the US progressive system. Only the income within each bracket is taxed at that bracket rate — not all of your income. If you earn 0,000 and the 22% bracket starts at 4,725, only the ,275 above that threshold is taxed at 22%; everything below is taxed at lower rates. Your effective tax rate — total taxes divided by total income — is always lower than your marginal rate. Understanding this difference prevents the misconception from discouraging productive earning.",
    ],
    quiz: [
      {
        question: "What does 'progressive tax' mean?",
        options: [
          "Taxes increase each year regardless of income",
          "Higher income is taxed at higher rates, but only on the income within each bracket",
          "The government progresses toward tax-free income over time",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the difference between marginal and effective tax rate?",
        options: [
          "They are always the same amount",
          "Marginal rate is on the next dollar earned; effective rate is the average across all income",
          "Effective rate is always higher than marginal rate",
        ],
        correctIndex: 1,
      },
      {
        question: "Is it possible for a pay raise to result in you earning less after taxes?",
        options: [
          "Yes — moving to a higher bracket taxes all your income at the higher rate",
          "No — only the income in the higher bracket is taxed at that rate, so take-home always increases",
          "Only if the raise is very small",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-02",
    title: "Reading Your First W-2 Form",
    ageGroup: "16-18",
    category: "Basics",
    summary: "The W-2 form is your annual wage and tax statement — understanding every box is essential for accurate tax filing.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "A W-2 form is sent by your employer each January and shows your total earnings and all taxes withheld during the prior calendar year. You need this document to file your federal and state tax returns. Every employee receives a W-2 from each employer they worked for during the year.",
      "Key W-2 boxes: Box 1 (wages, tips, other compensation — your gross taxable income), Box 2 (federal income tax withheld), Box 4 (Social Security tax withheld), Box 6 (Medicare tax withheld), Box 16 (state wages), and Box 17 (state income tax withheld). The amounts in boxes 2, 4, and 6 represent taxes already paid to the government on your behalf throughout the year.",
      "Comparing Box 2 to your actual tax liability (calculated when filing) determines whether you receive a refund (withheld more than owed) or owe additional tax (withheld less than owed). Most teenagers with part-time income find they either break even or receive a small refund, depending on how their W-4 was filled out when they started the job.",
      "Box 12 of the W-2 contains codes that many first-time filers overlook. Code D indicates pre-tax 401(k) contributions, which reduce your federal taxable income. Code DD shows the cost of employer-sponsored health insurance — informational only, not affecting your return. If the Social Security wages in Box 3 differ significantly from Box 1, it is typically due to pre-tax benefit deductions reducing your taxable wages. Keeping your W-2 for at least 7 years after filing is recommended, as the IRS generally has 3 years to audit but 6 years in cases of substantial underreporting.",
    ],
    quiz: [
      {
        question: "When do employers send W-2 forms to employees?",
        options: [
          "At the end of each pay period",
          "Each January for the prior calendar year",
          "Only when an employee requests one",
        ],
        correctIndex: 1,
      },
      {
        question: "What does Box 1 of a W-2 show?",
        options: [
          "Total Social Security taxes withheld",
          "Your gross taxable wages and compensation for the year",
          "Your net take-home pay",
        ],
        correctIndex: 1,
      },
      {
        question: "What determines whether you receive a tax refund after filing?",
        options: [
          "Whether your employer chose to withhold extra taxes",
          "Whether more was withheld from your paychecks than your actual tax liability",
          "The size of your final paycheck of the year",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-03",
    title: "How to File a Tax Return",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Filing a tax return is required for most working Americans and is much simpler than most people expect for straightforward income situations.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "check-circle",
    body: [
      "A tax return is the form you submit to the IRS reporting your income and calculating the tax you owe (or the refund you are due). Most US residents who earn income above a minimum threshold (which changes annually — typically around $12,000 for single filers) are required to file. Even those below the threshold should file if they want to receive any refund of withheld taxes.",
      "For simple situations — a W-2 from a part-time job with no other income — filing is straightforward. The IRS offers Free File — free tax software for people earning below approximately $79,000 — through their website. Commercial software like TurboTax and H&R Block also offer free options for simple returns. These programs guide you through each step with clear questions.",
      "The filing deadline for federal returns is typically April 15th. Filing early is advantageous: refunds are received sooner, and if you owe, you have more time to gather funds without stress. If you need more time, you can file for a free extension — but the extension is for filing, not for paying any tax owed.",
      "Filing on time — even if you cannot pay what you owe — is critical. The failure-to-file penalty is 5% of unpaid taxes per month, up to 25%, while the failure-to-pay penalty is only 0.5% per month. If you cannot pay your full balance, filing on time and paying what you can dramatically reduces the total penalty. The IRS also offers installment agreements that allow monthly payment plans. Many people who owe taxes delay filing out of anxiety, not realizing that the delay multiplies their problem significantly. Submitting your return on time and dealing with the payment separately is always the better choice.",
    ],
    quiz: [
      {
        question: "Who is generally required to file a federal tax return?",
        options: [
          "Only people with income over $100,000",
          "Most people earning income above the minimum threshold, typically around $12,000 for single filers",
          "Only people who receive a W-2 from an employer",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you file a return even if your income is below the filing requirement?",
        options: [
          "The government requires it regardless of income",
          "To receive any refund of taxes already withheld from your paychecks",
          "To avoid penalties for low-income earners",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the typical federal tax filing deadline?",
        options: [
          "December 31st",
          "April 15th",
          "January 1st",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-04",
    title: "Deductions and Tax Credits Explained",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Deductions reduce your taxable income while credits directly reduce your tax owed — credits are generally more valuable.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "percent",
    body: [
      "A tax deduction reduces the amount of income subject to tax. If you are in the 22% tax bracket and claim a $1,000 deduction, your tax bill decreases by $220 (22% of $1,000). Deductions are valuable but their benefit depends on your tax bracket — the same deduction is worth more to someone in a higher bracket.",
      "A tax credit directly reduces your tax bill dollar for dollar, regardless of tax bracket. A $500 tax credit reduces taxes owed by exactly $500 for anyone who claims it, making credits more straightforwardly valuable than deductions of the same amount. Refundable credits can even result in a refund exceeding what you paid in, providing a positive benefit.",
      "For teenagers and young adults, the most commonly applicable tax benefits include the standard deduction (a large, automatic deduction most filers claim rather than itemizing individual deductions), the American Opportunity Tax Credit for qualified college expenses, and the Earned Income Tax Credit for lower-income workers. Understanding which apply to your situation can meaningfully reduce your tax bill.",
      "For young adults with straightforward financial situations, the standard deduction is almost always preferable to itemizing. In 2024, the standard deduction for a single filer is 4,600 — you would need itemized deductions exceeding this amount to benefit from itemizing. Mortgage interest, state taxes, and large charitable donations are the most common reasons people itemize, none of which typically apply to students or early-career workers. As your financial life grows more complex — home ownership, significant charitable giving, business expenses — revisiting whether to itemize becomes worthwhile. Until then, taking the standard deduction is both simpler and usually more beneficial.",
    ],
    quiz: [
      {
        question: "What does a tax deduction do?",
        options: [
          "Reduces your tax bill dollar for dollar",
          "Reduces the amount of your income that is subject to tax",
          "Adds money to your tax refund directly",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is a tax credit generally more valuable than a deduction of the same amount?",
        options: [
          "Credits are only available to wealthy taxpayers",
          "Credits reduce tax owed dollar for dollar, while deductions only partially reduce the tax owed",
          "Credits are easier to claim than deductions",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the standard deduction?",
        options: [
          "A fee deducted from your paycheck automatically",
          "A large, automatic deduction most filers claim instead of itemizing individual deductions",
          "The deduction for one standard dependent",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-05",
    title: "Federal vs State Taxes",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Most Americans pay both federal and state income taxes — understanding how they interact prevents surprise tax bills.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "briefcase",
    body: [
      "The United States has both a federal income tax (collected by the IRS and applying to everyone in all 50 states) and state income taxes (collected by individual states and varying significantly by location). These are two separate tax systems with separate calculations, rates, and filings.",
      "State income tax rates vary widely. Some states — like Texas, Florida, and Washington — have no state income tax at all, which effectively gives residents higher take-home pay than comparable workers in high-tax states. Other states, like California and New York, have significant state income taxes that can add 6% to 13% to a high earner's tax burden.",
      "When you file taxes, you typically file both a federal return and a state return (if your state requires it). Your W-2 shows both federal and state taxes withheld separately. State tax rates, brackets, deductions, and credits all differ from federal rules — most people use tax software that handles both returns simultaneously.",
      "State and local taxes can create meaningful variation in cost of living between locations. For someone earning 0,000 annually, the difference between living in a high-tax state like California versus a no-income-tax state like Texas or Florida can amount to ,000 to ,000 per year in state income taxes alone. Remote workers are increasingly choosing their state of residence strategically, though this requires genuine domicile change to be legally sound. Understanding the full tax picture of a location — including property tax, sales tax, and state income tax — is an important factor when evaluating where to live and work.",
    ],
    quiz: [
      {
        question: "Do all US states have a state income tax?",
        options: [
          "Yes — all 50 states collect state income tax",
          "No — several states have no state income tax",
          "Only states with populations over 5 million have state income tax",
        ],
        correctIndex: 1,
      },
      {
        question: "Where do you find the state income taxes withheld from your paycheck?",
        options: [
          "On your federal 1040 form",
          "In specific boxes on your W-2 form showing state wages and state tax withheld",
          "In a separate letter from the IRS",
        ],
        correctIndex: 1,
      },
      {
        question: "How do state income tax rules compare to federal rules?",
        options: [
          "State rules are identical to federal rules",
          "State rates, brackets, deductions, and credits all differ from federal rules",
          "States only copy the federal system with no changes",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-06",
    title: "FICA: Social Security and Medicare Taxes",
    ageGroup: "16-18",
    category: "Basics",
    summary: "FICA taxes fund Social Security and Medicare — understanding them explains a significant portion of every American worker's paycheck.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "shield",
    body: [
      "FICA stands for Federal Insurance Contributions Act — the law requiring both employees and employers to contribute to Social Security and Medicare. Every employed worker pays 6.2% of wages in Social Security tax (up to an annual wage cap) and 1.45% in Medicare tax, for a combined 7.65%. Employers pay an identical matching amount on your behalf.",
      "Social Security provides retirement income, disability benefits, and survivor benefits. Medicare provides health insurance for people over 65 and for those with certain disabilities. Your FICA contributions are building your future entitlement to these programs — the amounts you pay throughout your working life affect your future Social Security benefit amount.",
      "FICA taxes are non-negotiable — they apply to all wages from employment and cannot be reduced through deductions or credits. Self-employed workers pay the full 15.3% (both the employee and employer portions) through self-employment tax, though they can deduct half of this when calculating income taxes. Understanding FICA helps you reconcile why your take-home pay is significantly less than your gross wage.",
      "Freelancers and self-employed individuals pay self-employment tax instead of FICA — and the rate is 15.3%, not 7.65%, because they pay both the employee and employer portions. This is a significant financial reality for anyone considering self-employment: your tax obligation on each dollar of profit is higher than as an employee. The offsetting benefit is that half of self-employment tax is deductible from your federal income taxes, partially reducing the impact. Budget at least 25% to 30% of all self-employment income for taxes before spending any of it, and make quarterly estimated tax payments to the IRS to avoid underpayment penalties.",
    ],
    quiz: [
      {
        question: "What does FICA fund?",
        options: [
          "Federal education programs and highway infrastructure",
          "Social Security and Medicare programs",
          "Military spending and national debt",
        ],
        correctIndex: 1,
      },
      {
        question: "What percentage of wages does an employee pay in combined FICA taxes?",
        options: [
          "2.5%", "7.65%", "15.3%",
        ],
        correctIndex: 1,
      },
      {
        question: "What additional FICA burden do self-employed workers face compared to employees?",
        options: [
          "The same 7.65% — self-employed pay the same as employees",
          "They pay the full 15.3% since they cover both employee and employer portions",
          "Self-employed workers are exempt from FICA",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-07",
    title: "What a Tax Refund Actually Means",
    ageGroup: "16-18",
    category: "Basics",
    summary: "A tax refund is not a bonus — it is your own money returned after you overpaid the government throughout the year.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "dollar-sign",
    body: [
      "Many people treat a tax refund as exciting extra money or a bonus. But a refund means you had too much withheld from your paychecks during the year — you overpaid the government and are receiving your own money back, with no interest for the time they held it. A large refund means you gave the government an interest-free loan all year.",
      "The ideal tax outcome is to owe a small amount or receive a very small refund — indicating that withholding was close to accurate. You can adjust your withholding by updating your W-4 form with your employer. If you have had large refunds multiple times, asking your employer's HR to help you adjust your W-4 could result in more money in each paycheck throughout the year.",
      "That said, for people who struggle to save, a forced withholding 'savings' plan — accepting a large refund in exchange for effectively forced saving — can be a practical tool. The financial cost (no interest earned) is small; the behavioral benefit (having a lump sum to put toward a goal in spring) can be worth it for some people. Know what your refund represents before deciding how to manage it.",
      "Adjusting your W-4 to reduce withholding is straightforward but requires calculating your expected annual tax liability carefully. The IRS provides a Tax Withholding Estimator tool at irs.gov that walks you through the calculation. If you reduce withholding and underpay by more than ,000, you may owe a small underpayment penalty at filing. The ideal outcome is a refund or balance due of less than a few hundred dollars, indicating that your withholding was accurate throughout the year. Reviewing and updating your W-4 when your income, filing status, or deductions change significantly keeps your withholding calibrated.",
    ],
    quiz: [
      {
        question: "What is a tax refund?",
        options: [
          "A bonus from the government for filing on time",
          "Your own overpaid money returned — you withheld more taxes than you owed",
          "A payment from your employer for working the prior year",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is a large refund not necessarily a good thing financially?",
        options: [
          "Large refunds are taxed at a higher rate",
          "It means you gave the government an interest-free loan all year instead of having that money available",
          "Large refunds can only be taken as store credit",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you reduce a large annual refund if you prefer more money in each paycheck?",
        options: [
          "Ask your employer to stop withholding taxes entirely",
          "Update your W-4 withholding form to more accurately reflect your tax liability",
          "File your return earlier in the year",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-08",
    title: "Freelance and Self-Employment Tax Basics",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Freelance and self-employment income is taxed differently than employment wages — understanding the differences prevents costly surprises.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "briefcase",
    body: [
      "When you earn money as a freelancer or independent contractor — tutoring, photography, graphic design, or any service where you are paid without an employer-employee relationship — no taxes are withheld from your payment. You are responsible for calculating and paying your own taxes, including both income tax and the full 15.3% self-employment tax (both employee and employer FICA portions).",
      "If your net self-employment income exceeds $400 in a year, you must file a tax return and pay self-employment tax. If you expect to owe more than $1,000 in taxes for the year, the IRS requires quarterly estimated tax payments — due in April, June, September, and January — to avoid underpayment penalties.",
      "The silver lining: self-employed workers can deduct legitimate business expenses — equipment, software, a portion of phone costs — from income before calculating tax. These deductions reduce your taxable self-employment income and the taxes owed on it. Keeping clear records of business expenses is essential for claiming these deductions accurately.",
      "Tracking deductible business expenses throughout the year is one of the highest-value habits for self-employed workers. Legitimate deductions — the business portion of your phone bill, home office space, equipment, software, professional development, and business transportation — directly reduce your taxable self-employment income dollar for dollar. On ,000 in deductions for someone in the 22% federal bracket plus 15.3% self-employment tax, the actual tax savings is roughly 70. Using a dedicated bank account and credit card for business expenses makes categorization straightforward and provides a clean record without requiring you to sort through personal transactions.",
    ],
    quiz: [
      {
        question: "What happens to tax withholding when you earn freelance income?",
        options: [
          "Your client withholds taxes just like an employer",
          "No taxes are withheld — you are responsible for calculating and paying them yourself",
          "The IRS withholds automatically from your bank account",
        ],
        correctIndex: 1,
      },
      {
        question: "What are quarterly estimated tax payments?",
        options: [
          "Refunds paid quarterly to self-employed workers",
          "Advance tax payments made four times per year to avoid underpayment penalties",
          "Quarterly reviews of your tax bracket",
        ],
        correctIndex: 1,
      },
      {
        question: "What business expenses can self-employed workers deduct?",
        options: [
          "Personal expenses like food and clothing",
          "Legitimate business costs like equipment, software, and a portion of phone costs",
          "Any expense that feels work-related",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-09",
    title: "Tax-Advantaged Accounts That Save You Money",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Tax-advantaged accounts let your money grow more efficiently by reducing or eliminating the taxes normally owed on investment gains.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "save",
    body: [
      "Tax-advantaged accounts are investment or savings accounts that receive special treatment under the tax code — either reducing taxes now or eliminating taxes on growth in the future. Using these accounts is one of the most powerful legal strategies for building wealth, because taxes on investment gains compound over time just as the gains themselves do.",
      "The Roth IRA is the most valuable tax-advantaged account for young people with earned income. Contributions are made with after-tax money, but all growth and withdrawals in retirement are completely tax-free. On $5,000 invested at 17 that grows to $100,000 by retirement, you pay zero tax on the $95,000 gain. The tax savings over a lifetime are extraordinary.",
      "The 401(k) (through an employer) reduces your taxable income now by contributing pre-tax dollars. These grow tax-deferred — you pay taxes when you withdraw in retirement. Young people in lower tax brackets often benefit more from the Roth than the 401(k), since they currently pay relatively low tax rates and expect their rate to be higher in retirement.",
      "The long-term value of tax-advantaged accounts is difficult to overstate. An 18-year-old who contributes ,000 to a Roth IRA and invests it in a broad market index fund could have over 00,000 tax-free at age 65 at a 9% average return — from a single year contribution. Contributing to an HSA if you have a qualifying high-deductible health plan adds another layer: contributions are pre-tax, growth is tax-free, and withdrawals for medical expenses are tax-free — making HSAs the only triple-tax-advantaged account available. Maxing out available tax-advantaged accounts before investing in taxable brokerage accounts is a foundational principle of efficient wealth building.",
    ],
    quiz: [
      {
        question: "What makes tax-advantaged accounts so powerful for wealth building?",
        options: [
          "They guarantee higher investment returns",
          "They reduce or eliminate taxes on growth, preventing taxes from compounding alongside gains",
          "The government contributes to these accounts on your behalf",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the key tax advantage of a Roth IRA?",
        options: [
          "Contributions are tax-deductible today",
          "All growth and qualified withdrawals in retirement are completely tax-free",
          "The IRS adds 10% to every contribution",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is a Roth IRA often recommended over a traditional 401(k) for young, lower-income earners?",
        options: [
          "Roth IRAs always have higher contribution limits",
          "Young people in lower tax brackets benefit more from tax-free growth since rates are likely higher in retirement",
          "Traditional 401(k)s are not available until age 30",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-tax-1618-10",
    title: "Keeping Financial Records for Tax Season",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Good year-round record-keeping makes tax filing straightforward and protects you if the IRS ever has questions.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "Tax filing is significantly easier when records are maintained throughout the year rather than scrambled together in April. The essential documents to keep: all W-2 forms (employment income), 1099 forms (freelance or investment income), receipts for deductible business expenses if self-employed, year-end statements from investment accounts (showing dividends and capital gains), and records of any significant financial transactions.",
      "For employees with simple W-2 income and no side income, recordkeeping is minimal — just keep your W-2 when it arrives in January. For anyone with freelance income, deductible expenses, or investment accounts, more systematic records are needed. Creating a digital folder for each tax year and adding documents as they arrive prevents the frantic search in April.",
      "The IRS can audit returns for up to three years after filing (and longer for fraud or significant under-reporting). Keeping records for at least three years after filing a return ensures you can substantiate everything if audited. Digital records stored securely are perfectly acceptable and more reliable than paper documents that can be lost.",
      "Digital record-keeping is significantly more reliable than physical storage for financial documents. Scanning or photographing paper receipts and storing them in a cloud folder organized by year and category ensures they are available even if a hard drive fails or physical documents are lost. The IRS recommends keeping tax returns indefinitely, and supporting documents for at least 7 years. For freelancers and business owners, accounting software that connects to your bank accounts automates much of the categorization work throughout the year, making tax season a matter of review rather than reconstruction. Establishing the system once and maintaining it consistently is far easier than attempting to recreate a full year of records under deadline pressure.",
    ],
    quiz: [
      {
        question: "What is the most important W-2 action to take when it arrives in January?",
        options: [
          "File your taxes immediately the day it arrives",
          "Keep it in a designated tax folder for the year — you need it to file",
          "Mail it back to your employer to confirm accuracy",
        ],
        correctIndex: 1,
      },
      {
        question: "For how long should you keep tax records after filing a return?",
        options: [
          "Only until you receive your refund",
          "At least three years, the standard IRS audit window",
          "Exactly one year",
        ],
        correctIndex: 1,
      },
      {
        question: "Are digital records acceptable for tax purposes?",
        options: [
          "No — only paper originals are accepted by the IRS",
          "Yes — digital records stored securely are perfectly acceptable",
          "Only if certified by an accountant",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- Banking and Accounts 16-18 (10) ---
  {
    id: "lib-bk-1618-01",
    title: "Choosing the Right Bank for Your Life Stage",
    ageGroup: "16-18",
    category: "Basics",
    summary: "The right bank for your current needs may not be right for five years from now — knowing what to evaluate helps you choose and switch wisely.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "Choosing a bank involves evaluating several dimensions: fee structure, interest rates on savings, ATM network size and reimbursement, mobile app quality, customer service reputation, and whether the bank supports the account types you need (including Roth IRAs and investment accounts if relevant). Not all banks excel in all categories.",
      "At your life stage — entering adulthood — online banks often offer the best combination of high savings interest rates, no monthly fees, and strong app experiences. Traditional banks offer physical branches (valuable if you deposit cash frequently), a wider range of services (loans, mortgages, financial advice), and established relationships.",
      "A practical approach: maintain a free checking account at a local bank for cash deposits and physical banking needs, and a high-yield savings account at an online bank for savings that should grow. This combination captures the best of both — branch access and high-yield savings — without compromise.",
      "Credit unions are an often-overlooked alternative to traditional banks that many young adults qualify for without realizing it. Credit unions are member-owned financial cooperatives that typically offer lower loan rates, higher savings rates, and lower fees than commercial banks. Membership eligibility has expanded significantly — many credit unions accept members based on employer, geographic region, alumni status, or even a small charitable donation. Comparing a credit union rates and fees against your current bank takes 15 minutes and can identify meaningfully better terms, particularly for auto loans and personal loans where rate differences can save thousands over the life of the loan.",
    ],
    quiz: [
      {
        question: "What are key dimensions to evaluate when choosing a bank?",
        options: [
          "Only the interest rate on savings accounts",
          "Fees, interest rates, ATM network, app quality, customer service, and account types",
          "Only whether the bank has physical branches nearby",
        ],
        correctIndex: 1,
      },
      {
        question: "What advantage do traditional banks have over online banks?",
        options: [
          "Always higher interest rates on savings",
          "Physical branches for in-person banking needs like cash deposits",
          "They charge no fees of any kind",
        ],
        correctIndex: 1,
      },
      {
        question: "What practical combination captures the best of both bank types?",
        options: [
          "Using only an online bank for everything",
          "A free local bank checking account plus a high-yield online savings account",
          "Having accounts at five different banks for diversification",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-02",
    title: "Online Banks vs Traditional Banks",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Online and traditional banks offer meaningfully different experiences — understanding both helps you choose what fits your life.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "globe",
    body: [
      "Online banks operate entirely digitally with no physical branches. Because they have lower overhead than traditional banks, they typically offer higher interest rates on savings (often 4% to 5% vs 0.01% at traditional banks), no monthly fees on most accounts, and competitive features. Their downside is the absence of physical branches — depositing cash requires a workaround like purchasing a money order or using a retail location partner.",
      "Traditional banks have branches where you can deposit cash, speak with bankers in person, and access a full range of services. Their savings interest rates are typically much lower, and many charge monthly maintenance fees unless you maintain minimum balances. However, branch access is genuinely valuable in some situations — complex transactions, notarization, or physical document handling.",
      "Your banking needs determine the right choice. If you receive checks or cash income frequently and value in-person service, a traditional bank may serve you better. If most of your transactions are digital and you want maximum savings interest with no fees, an online bank is likely superior for savings while you may still want a basic traditional account for cash handling.",
      "A practical strategy used by many financially organized young adults is to maintain accounts at both types of institutions: a high-yield savings account at an online bank for accumulating money, and a checking account at a local credit union for in-person needs. The online savings account compounds at competitive rates while the local account handles cash deposits, ATM access, and in-person transactions. Linking the accounts for transfers takes 1 to 2 business days but is free and straightforward. This two-bank approach captures the advantages of both institution types without the disadvantages of either.",
    ],
    quiz: [
      {
        question: "Why can online banks offer higher interest rates than traditional banks?",
        options: [
          "Online banks take more risk with depositors' money",
          "Lower overhead without physical branches allows them to share savings with customers",
          "Online banks are subsidized by the government",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a significant limitation of online-only banks?",
        options: [
          "They are not FDIC insured",
          "They cannot accept cash deposits without a workaround",
          "They charge higher fees than traditional banks",
        ],
        correctIndex: 1,
      },
      {
        question: "Who might specifically benefit from maintaining a traditional bank account?",
        options: [
          "Anyone who wants the highest interest on savings",
          "People who regularly receive cash income or value in-person banking for complex needs",
          "Only business owners who need special business services",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-03",
    title: "Maximizing Your High-Yield Savings",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Strategically using high-yield savings accounts for different purposes maximizes the interest you earn on every savings dollar.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "trending-up",
    body: [
      "Many online banks allow you to create multiple savings accounts — or 'buckets' within one account — with custom labels. This feature enables you to maintain separate savings pools (emergency fund, car fund, travel fund, general savings) within one bank, each earning the same high interest rate, while keeping them mentally and visually separate.",
      "To maximize savings interest: keep as little as needed in your checking account (which earns little or no interest) and transfer larger amounts to your high-yield savings account quickly after receiving income. Since most online banks complete transfers in one to two business days, you can keep money in the high-yield account and move it to checking only when you need to spend it.",
      "Compounding occurs monthly on most high-yield savings accounts — interest earned each month is added to your balance and earns interest the following month. Leaving savings untouched (beyond emergencies) maximizes compounding. Withdrawing and redepositing frequently does not significantly reduce interest, but maintaining a consistently growing balance accelerates it.",
      "The psychological benefit of naming and separating savings goals is well-documented in behavioral economics research. People who label savings accounts by purpose — Emergency Fund, Europe Trip, Car Down Payment — save more consistently and raid savings for unrelated expenses less often than those with a single undifferentiated savings pool. Some online banks allow you to create a dozen or more separate accounts with custom names and individual interest tracking. Reviewing these accounts monthly and watching each balance grow toward its specific goal reinforces the habit and provides clear evidence of progress that a single aggregated balance does not offer.",
    ],
    quiz: [
      {
        question: "What is the benefit of creating multiple labeled savings accounts or buckets?",
        options: [
          "Each bucket earns a different interest rate",
          "It keeps separate savings goals mentally distinct while earning high interest on all of them",
          "Banks charge lower fees for accounts with multiple buckets",
        ],
        correctIndex: 1,
      },
      {
        question: "To maximize interest earned, where should you keep most of your money?",
        options: [
          "In your checking account for immediate access",
          "In your high-yield savings account, moving to checking only when needed",
          "Equally split between checking and savings",
        ],
        correctIndex: 1,
      },
      {
        question: "How does compounding work in a high-yield savings account?",
        options: [
          "Interest is paid only once annually",
          "Interest earned monthly is added to the balance and earns more interest the following month",
          "Interest rates double every year on high-yield accounts",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-04",
    title: "Opening a Roth IRA as a Young Adult",
    ageGroup: "16-18",
    category: "Basics",
    summary: "A Roth IRA opened in your teens or early twenties is one of the most powerful financial decisions you can make — and it is simpler to open than most people think.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "star",
    body: [
      "A Roth IRA (Individual Retirement Account) allows you to contribute after-tax money that grows completely tax-free. All investment gains, dividends, and withdrawals in retirement are tax-free. You can contribute up to $7,000 per year (as of 2024, adjusted periodically) — but only up to the amount of earned income you have for the year. If you earn $2,000 from a job, you can contribute up to $2,000.",
      "Opening a Roth IRA requires earned income — wages from a job, freelance income, or self-employment. Anyone under 18 needs a parent to open a custodial Roth IRA. Major brokerages like Fidelity, Schwab, and Vanguard offer custodial Roth IRAs with no account minimums. The process takes about 15 minutes online.",
      "The time advantage of a Roth IRA started at 17 versus 30 is dramatic. Money contributed at 17 has 48 years to compound before a typical retirement age of 65. The same dollar contributed at 30 has only 35 years. Because compounding is exponential, those 13 extra years can double or triple the final account value from the same contributions.",
      "The Roth IRA flexibility makes it especially valuable for young adults who may need access to funds before retirement. Contributions — not earnings — can be withdrawn at any time, at any age, without penalty or taxes, because they were already taxed when deposited. This means a Roth IRA can function as a secondary emergency fund for disciplined savers who would only access it in genuine hardship. The five-year rule applies only to earnings, meaning earnings withdrawn before age 59.5 or before the account is five years old may face taxes and penalties. Understanding this distinction lets you hold a Roth IRA with confidence that your contributions are accessible without sacrificing long-term tax-free growth on earnings.",
    ],
    quiz: [
      {
        question: "What is the tax advantage of a Roth IRA?",
        options: [
          "Contributions are tax-deductible today",
          "All growth and qualified retirement withdrawals are completely tax-free",
          "The government matches contributions up to 50%",
        ],
        correctIndex: 1,
      },
      {
        question: "What limits how much you can contribute to a Roth IRA in a given year?",
        options: [
          "The annual contribution limit, but no more than your earned income for the year",
          "Only the annual contribution limit regardless of income",
          "Your age and credit score",
        ],
        correctIndex: 0,
      },
      {
        question: "What is required to open a Roth IRA at 17?",
        options: [
          "A full-time job and Social Security income",
          "Earned income and a parent to open a custodial account",
          "A credit score above 700",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-05",
    title: "Certificates of Deposit (CDs) Explained",
    ageGroup: "16-18",
    category: "Basics",
    summary: "CDs offer higher interest than standard savings accounts in exchange for locking up your money for a fixed period.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "lock",
    body: [
      "A Certificate of Deposit (CD) is a savings product that pays a fixed interest rate in exchange for your commitment to leave the money untouched for a specific term — commonly three months, six months, one year, or five years. The interest rate is typically higher than a standard savings account because you surrender access to the funds for the term.",
      "If you withdraw money from a CD before the term ends, you face an early withdrawal penalty — typically several months of interest. This makes CDs appropriate only for money you are certain you will not need for the term. Funds you might need access to in an emergency belong in a high-yield savings account, not a CD.",
      "CDs are most useful for money with a specific future purpose and a defined timeline — money for a car purchase in 12 months, college tuition due in six months, or any sum you want to grow safely without the risk of touching it. They are FDIC insured up to $250,000 and considered among the safest saving instruments available.",
      "CD laddering is a strategy that balances yield and liquidity by spreading money across multiple CDs with staggered maturity dates. Instead of putting ,000 in a single 3-year CD, you might put ,000 each in CDs maturing at 6 months, 1 year, 18 months, 2 years, and 3 years. As each CD matures, you reinvest it in a new 3-year CD at the prevailing rate. Within 18 months, all your CDs are rolling over annually, giving you ongoing access to cash and exposure to current interest rates. This approach is particularly effective when interest rates are expected to rise, as each maturing CD can be reinvested at a higher rate than the one it replaces.",
    ],
    quiz: [
      {
        question: "What do you give up in exchange for a higher interest rate on a CD?",
        options: [
          "FDIC insurance protection",
          "Access to your money for the agreed-upon term",
          "The ability to earn interest at all",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens if you withdraw from a CD before the term ends?",
        options: [
          "You receive no interest but can access the principal",
          "You face an early withdrawal penalty, typically several months of interest",
          "Nothing — CDs are always fully liquid",
        ],
        correctIndex: 1,
      },
      {
        question: "What type of money is most appropriate for a CD?",
        options: [
          "Your emergency fund",
          "Money with a specific future purpose and a timeline you can commit to",
          "Money you might need to access at any time",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-06",
    title: "Money Market Accounts",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Money market accounts combine features of checking and savings accounts, often with higher interest rates and limited check-writing ability.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "pie-chart",
    body: [
      "A money market account (MMA) is a hybrid between a checking and savings account. Like a savings account, it pays higher interest than a standard checking account. Like a checking account, it often allows a limited number of checks or debit card transactions per month. Interest rates are typically competitive with high-yield savings accounts.",
      "Money market accounts often have higher minimum balance requirements than regular savings accounts — sometimes $1,000 to $10,000 minimum to earn the high rate or avoid fees. Below the minimum, the rate may drop significantly or a monthly fee may apply. Reading the full terms before opening is essential.",
      "Money market accounts are most useful as a home for an emergency fund or short-term savings that you might need to access occasionally. They are FDIC insured and generally considered very safe. For longer-term savings, the investment accounts and high-yield savings approaches covered elsewhere are often more appropriate.",
      "When comparing money market accounts and high-yield savings accounts, look beyond the advertised rate to the conditions attached. Some money market accounts offer promotional rates that drop significantly after 3 to 6 months. Others require minimum balances of 0,000 or more to earn the advertised APY. High-yield savings accounts from reputable online banks often offer competitive or higher rates with no minimum balance requirement and no promotional expiration. Rates for both account types fluctuate with the federal funds rate, so the best option today may not be the best option in a year — checking rates annually takes minutes and can be worth hundreds of dollars over time.",
    ],
    quiz: [
      {
        question: "What makes a money market account a hybrid between checking and savings?",
        options: [
          "It offers unlimited transactions and zero interest",
          "It pays higher interest like savings while allowing limited check or debit transactions like checking",
          "It automatically moves money between checking and savings",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a common requirement of money market accounts that standard savings accounts may not have?",
        options: [
          "A minimum term before you can withdraw",
          "A higher minimum balance to earn the high rate or avoid fees",
          "A parent's signature for all transactions",
        ],
        correctIndex: 1,
      },
      {
        question: "For what purpose are money market accounts most useful?",
        options: [
          "Long-term investments with a 30-year horizon",
          "Emergency funds or short-term savings you might occasionally need to access",
          "Daily spending money",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-07",
    title: "Understanding Bank Fees in the Fine Print",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Bank fees are often buried in account agreements but can add up to hundreds of dollars annually — knowing what to look for protects you.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "Banks generate significant revenue from fees — monthly maintenance fees, overdraft fees, ATM fees, wire transfer fees, minimum balance fees, and paper statement fees. These fees are disclosed in account agreements that most people never read. A brief review of the fee schedule before opening any account prevents unpleasant surprises.",
      "Monthly maintenance fees on checking accounts typically range from $12 to $25 — potentially $144 to $300 per year for a basic account. Most banks waive this fee if you maintain a minimum daily balance or receive a qualifying direct deposit. Understanding the waiver conditions ensures you never pay the fee unnecessarily.",
      "Online banks typically charge far fewer and lower fees than traditional banks — many offer completely fee-free accounts. For basic banking needs, there is rarely a reason to accept a monthly fee account when fee-free alternatives exist. Always compare the full fee structure, not just the headline interest rate or account features, when evaluating banking options.",
      "Negotiating bank fees is more effective than most people realize. When a fee appears on your account for the first time — particularly an overdraft or a monthly maintenance fee you failed to avoid — calling customer service and requesting a courtesy waiver is successful in a majority of cases, particularly for customers with a history of consistent deposits and low overdraft frequency. Banks value retention and are frequently authorized to waive one or two fees per year without escalation. Documenting what you asked for, who you spoke with, and what was agreed ensures the waiver is applied. If refused, comparing competitor accounts and threatening to close your account in writing is sometimes sufficient to prompt a reversal.",
    ],
    quiz: [
      {
        question: "What range do typical monthly maintenance fees at traditional banks fall in?",
        options: [
          "$1 to $3 per month",
          "$12 to $25 per month — up to $300 per year",
          "$50 to $100 per month",
        ],
        correctIndex: 1,
      },
      {
        question: "How can you often avoid a monthly maintenance fee at a traditional bank?",
        options: [
          "By using the account every single day",
          "By maintaining a minimum balance or receiving qualifying direct deposits",
          "By having a credit card with the same bank",
        ],
        correctIndex: 1,
      },
      {
        question: "What should you compare beyond interest rates and features when evaluating banking options?",
        options: [
          "The bank's social media following",
          "The full fee structure to ensure no hidden costs erode the value",
          "Only the branch locations",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-08",
    title: "Wire Transfers and ACH Payments",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Understanding the difference between wire transfers and ACH payments helps you choose the right method for each transaction.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "zap",
    body: [
      "ACH (Automated Clearing House) transfers are electronic bank-to-bank transfers processed through a network that handles most routine transactions — direct deposits, bill payments, and standard bank transfers. ACH transfers are free at most banks and typically settle within one to three business days.",
      "Wire transfers are faster — often settling the same day or next business day — but typically cost $15 to $30 per domestic transfer from the sender (international wires cost more). Wire transfers are appropriate for urgent, large transactions where speed is critical, like a security deposit on an apartment or a time-sensitive payment.",
      "A critical security note: wire transfers are essentially irreversible. Once sent, the money is gone — banks cannot recall completed wire transfers in most cases. This makes them a prime target for scammers who create urgency around sending money quickly. Never wire money based on urgent requests from unknown parties, regardless of how convincing the story.",
      "Wire transfer fraud is one of the most common and financially devastating scams targeting individuals and businesses. Because wire transfers are irreversible, scammers use urgency and impersonation to pressure victims into sending funds before they can verify legitimacy. Common scenarios include a fake landlord requesting rent by wire, a fraudulent IRS agent demanding immediate payment, or an impersonator posing as a family member in an emergency. Legitimate businesses rarely require same-day wire transfers. If you receive any urgent wire request, hang up, independently find the organization official contact information, call them directly, and verify the request before initiating any transfer. No legitimate organization will penalize you for taking time to verify.",
    ],
    quiz: [
      {
        question: "What is the typical settlement time for an ACH transfer?",
        options: [
          "Instantly upon initiation",
          "One to three business days",
          "Seven to ten business days",
        ],
        correctIndex: 1,
      },
      {
        question: "When are wire transfers most appropriate?",
        options: [
          "For regular monthly bill payments",
          "For urgent, time-critical, large transactions where speed justifies the fee",
          "For all transactions over $100",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are wire transfers a target for scammers?",
        options: [
          "Wire transfers are slow and easy to intercept",
          "They are essentially irreversible — once sent, the money cannot be recalled",
          "Wire transfers expose your bank account number to recipients",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-09",
    title: "Banking for International Students and Travelers",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Managing money across borders requires accounts and cards designed for international use — knowing your options prevents unnecessary fees.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "globe",
    body: [
      "Standard debit and credit cards often charge 1% to 3% foreign transaction fees on international purchases, plus potentially unfavorable exchange rates. For international students or travelers, these fees accumulate quickly. Cards with no foreign transaction fees — offered by many major credit cards and some checking accounts — eliminate this cost entirely.",
      "For spending abroad, credit cards with no foreign transaction fees are generally preferred over debit cards because of stronger fraud protection and widely accepted exchange rates. Notify your bank before international travel so your card is not flagged as fraudulent when used overseas.",
      "International wire transfers can be expensive from traditional banks — $25 to $50 or more per transfer. Services like Wise (formerly TransferWise) offer international transfers at much closer to market exchange rates with significantly lower fees, making them the practical choice for sending or receiving money internationally regularly.",
      "Building a strong US credit history as an international student or newcomer requires deliberate strategy since most traditional credit scoring approaches assume a domestic credit history. Secured credit cards, where you deposit cash as collateral and receive a matching credit limit, allow you to build credit history from day one without relying on prior US credit. Some credit unions and banks offer credit-builder loans specifically designed for this situation. After 12 to 24 months of on-time payments, most secured cardholders qualify for traditional unsecured cards. Establishing US credit history early matters significantly if you plan to remain in the country — it affects your ability to rent housing, obtain a car loan, and eventually a mortgage.",
    ],
    quiz: [
      {
        question: "What are foreign transaction fees?",
        options: [
          "Fees charged for all ATM withdrawals",
          "Percentage fees (1%-3%) charged on purchases made in foreign currencies",
          "Fees for converting a foreign currency check",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you notify your bank before international travel?",
        options: [
          "Banks require advance notice before allowing any international spending",
          "International charges may otherwise be flagged as fraudulent and your card blocked",
          "Notification earns you a foreign transaction fee waiver",
        ],
        correctIndex: 1,
      },
      {
        question: "What advantage does Wise offer over traditional bank international wire transfers?",
        options: [
          "Much faster delivery times than any other service",
          "Rates closer to the market exchange rate with significantly lower fees",
          "Government insurance on all international transfers",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-bk-1618-10",
    title: "Building a Long-Term Banking Relationship",
    ageGroup: "16-18",
    category: "Basics",
    summary: "A long-term banking relationship with a good institution provides access to credit, service, and financial guidance that can benefit you for decades.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "users",
    body: [
      "Banking is not just about individual transactions — it is a relationship that deepens over time and opens financial doors. A bank that knows your history — deposits, payment behavior, savings patterns — is more likely to approve you for credit products like auto loans, mortgages, and business loans, often at better rates than an institution that does not know you.",
      "Building a good banking relationship involves consistent, responsible behavior: maintaining a positive balance, not overdrafting, setting up direct deposit, and using the account actively. Over years, this track record becomes valuable. Some banks even offer relationship pricing — better rates or waived fees — to long-term customers in good standing.",
      "This does not mean never switching banks — it means being intentional about where you establish your primary banking relationship and treating it like a professional relationship that should be maintained carefully. The account you open at 18 could still be serving you — with a mortgage, a business account, or an investment platform — at 40.",
      "The hidden value of a long banking relationship often surfaces when you need credit under challenging circumstances. A bank that has seen three years of consistent paycheck deposits, low overdraft incidents, and responsible account management is more likely to approve a personal loan during a difficult period, offer a higher initial credit limit, or provide flexibility during a short-term hardship. While online banks offer superior rates for savings, local relationship banks sometimes offer advantages in lending flexibility that purely digital institutions cannot match. A hybrid strategy — saving digitally at high yield while maintaining a secondary relationship with a local institution — positions you to benefit from both models at the right moments.",
    ],
    quiz: [
      {
        question: "How does a long banking history with one institution benefit you?",
        options: [
          "The bank pays you bonus interest for loyalty",
          "The bank knows your history and is more likely to approve you for credit products at favorable rates",
          "Long-term customers are exempt from all fees",
        ],
        correctIndex: 1,
      },
      {
        question: "What behaviors build a positive banking relationship over time?",
        options: [
          "Frequently switching accounts between banks",
          "Maintaining positive balances, avoiding overdrafts, and using the account consistently",
          "Keeping the account balance as high as possible at all times",
        ],
        correctIndex: 1,
      },
      {
        question: "What is 'relationship pricing' at a bank?",
        options: [
          "Special rates for people in a romantic relationship",
          "Better rates or waived fees offered to long-term customers in good standing",
          "The fee charged for opening a joint account with a partner",
        ],
        correctIndex: 1,
      },
    ],
  },

  // --- College Costs (10) ---
  {
    id: "lib-cc-1618-01",
    title: "The True Total Cost of College",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Tuition is just the beginning — the full cost of attendance is typically much higher and must be planned for holistically.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "The 'sticker price' of college is tuition and fees — but the true total cost of attendance (COA) includes housing, meals, books and supplies, transportation, and personal expenses. For most residential college students, room and board adds $10,000 to $15,000 or more per year to the base tuition cost. Books and supplies add another $1,000 to $2,000. The true annual cost of attending a private university can exceed $75,000.",
      "Understanding the true COA for each college on your list — not just tuition — is essential for comparing financial aid packages accurately. A college with higher tuition might offer more generous aid, resulting in a lower total net cost than a cheaper school with less aid. Net price calculators on each school's website estimate your actual cost after aid.",
      "The difference between the COA and your financial aid package is what you must cover through personal savings, parent contributions, loans, work-study, and outside scholarships. This gap — often called the 'unmet need' — is the number that determines how much you actually need to finance college.",
      "Comparing colleges by net price — sticker price minus expected grants and scholarships — rather than sticker price alone is essential for accurate financial comparisons. Two colleges with identical sticker prices of 5,000 may offer dramatically different net prices based on their endowment size and aid philosophy. Some colleges with high sticker prices are more affordable than state universities for low-to-middle-income families due to generous need-based aid. The federal College Scorecard at collegescorecard.ed.gov provides net price data, graduation rates, and median earnings for graduates by major — giving you tools to evaluate whether the specific investment in a specific institution and program is likely to generate sufficient financial return.",
    ],
    quiz: [
      {
        question: "What is typically included in the true cost of attendance beyond tuition?",
        options: [
          "Only textbooks",
          "Housing, meals, books, transportation, and personal expenses",
          "Tuition is the complete cost of attendance",
        ],
        correctIndex: 1,
      },
      {
        question: "Why might a higher-tuition school actually cost less than a cheaper school?",
        options: [
          "Higher-tuition schools always negotiate prices down",
          "More generous financial aid at a high-tuition school can result in a lower net cost",
          "Cheaper schools add more hidden fees",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a 'net price calculator' on a college website?",
        options: [
          "A tool for calculating your GPA impact on admissions",
          "A tool estimating your actual cost after aid based on your financial information",
          "A calculator for comparing tuition to the national average",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cc-1618-02",
    title: "How FAFSA Works and Why to File Early",
    ageGroup: "16-18",
    category: "Planning",
    summary: "The FAFSA is your gateway to federal financial aid — filing it early and accurately maximizes the aid you receive.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "check-circle",
    body: [
      "The Free Application for Federal Student Aid (FAFSA) is the form that determines your eligibility for federal grants, loans, and work-study programs — and many colleges also use it to determine their own institutional aid. Filing the FAFSA is free, and failing to file means missing out on aid you may qualify for. Nearly every college student should file, regardless of perceived family income.",
      "The FAFSA opens October 1st for the following academic year. Filing early matters because some aid — particularly state grants and school-specific institutional funds — is awarded on a first-come, first-served basis until money runs out. Students who file in October receive their financial aid packages before those who file in February, giving them more time to compare and negotiate.",
      "The FAFSA uses your family's financial information (tax returns from two years prior) to calculate your Expected Family Contribution (EFC) — now called the Student Aid Index (SAI). Schools subtract the SAI from their cost of attendance to determine your financial need. Understanding this calculation helps you anticipate your aid package.",
      "A common FAFSA mistake is assuming that family income is too high to qualify for any aid. FAFSA determines eligibility not just for need-based grants but also for all federal loans, federal work-study, and institutional merit aid at many colleges. Even families with higher incomes often qualify for unsubsidized federal loans, which carry more favorable terms than private loans. Additionally, many colleges use FAFSA data to determine merit aid distributions regardless of financial need. Submitting the FAFSA is always in your interest — the only cost is the time to complete the application, and the potential benefit is access to thousands of dollars in grants or favorable loan terms that are otherwise unavailable.",
    ],
    quiz: [
      {
        question: "What does the FAFSA determine?",
        options: [
          "Your college admissions eligibility",
          "Your eligibility for federal grants, loans, and work-study, and often institutional aid",
          "Your required major based on income",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does filing the FAFSA early matter?",
        options: [
          "Early filers receive a higher federal grant automatically",
          "Some aid is first-come, first-served and runs out if you file late",
          "The FAFSA is only available for a brief window in October",
        ],
        correctIndex: 1,
      },
      {
        question: "Should students from higher-income families still file the FAFSA?",
        options: [
          "No — higher-income families never qualify for any aid",
          "Yes — many colleges require it for institutional aid, and some grants are not income-limited",
          "Only if they expect to qualify for 100% grant coverage",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cc-1618-03",
    title: "Winning Scholarships: Where to Look",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Scholarships are free money that does not need to be repaid — finding and applying for them strategically can significantly reduce college costs.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "award",
    body: [
      "Scholarships are awards of money for school that do not need to be repaid. They are offered by colleges (merit and need-based), private organizations, community foundations, professional associations, employers, local businesses, and many other sources. The total amount of scholarship money available is enormous — but most of it requires active seeking and application.",
      "The most competitive scholarships are large national ones with thousands of applicants. Local scholarships — from your community foundation, local businesses, parent employers, and civic organizations — typically have far fewer applicants despite meaningful award amounts. Local scholarships often go unclaimed simply because students do not know about them.",
      "Scholarship search strategy: start with your school's counseling office (they track local and regional opportunities), search scholarship databases like Scholarships.com or Fastweb, ask parent employers whether they offer scholarships for employees' children, check your intended major's professional associations, and apply broadly — volume increases your odds. Treat scholarship applications like a part-time job during junior and senior year.",
      "The scholarship application process rewards consistency and volume over selective perfectionism. Applying to five large, well-known scholarships and stopping is a common mistake — competition for highly visible awards is intense, and the time per application is high relative to the probability of winning. A more effective strategy is to apply to many smaller, local, and niche scholarships where the competition pool is dramatically smaller. A 00 scholarship with 50 applicants is a better expected-value use of your time than a ,000 scholarship with 50,000 applicants. Treating scholarship applications as a part-time job — with a calendar of deadlines and a library of reusable essay components — can generate thousands of dollars in awards that peers overlook.",
    ],
    quiz: [
      {
        question: "Why are local scholarships often better targets than large national ones?",
        options: [
          "Local scholarships always award more money",
          "They have far fewer applicants, improving your odds of winning despite meaningful award amounts",
          "Local scholarships do not require applications",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a good starting point for finding scholarships?",
        options: [
          "Waiting for colleges to send scholarship information automatically",
          "Your school's counseling office, which tracks local and regional opportunities",
          "Social media scholarship advertisements",
        ],
        correctIndex: 1,
      },
      {
        question: "Why does applying to many scholarships increase your odds?",
        options: [
          "Applying to more automatically qualifies you for additional government aid",
          "Volume increases your chances since each application has independent odds of success",
          "Scholarship committees reward students who apply to many at once",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cc-1618-04",
    title: "Grants vs Loans: Know the Difference",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Grants are free money that never needs repayment — loans must be repaid with interest — understanding both shapes every financial aid decision.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "layers",
    body: [
      "A grant is financial aid that does not require repayment. Federal Pell Grants (for students with demonstrated financial need), state grants, and institutional grants from colleges are all free money — one of the most valuable parts of any financial aid package. Grants reduce college costs dollar for dollar with no future obligation.",
      "A loan is borrowed money that must be repaid with interest after you leave school. Federal loans (Stafford loans, PLUS loans) have protections and flexible repayment options. Private loans have fewer protections and often higher interest rates. All loans must eventually be repaid, making them fundamentally different from grants in long-term impact.",
      "When evaluating financial aid packages, always separate grants and scholarships (free money) from loans and work-study (earned or borrowed money). The true generosity of an aid package is measured by the grant amount — not the total aid number, which often includes loans you must repay. A package with $30,000 in grants is far better than one with $30,000 in loans.",
      "Tracking your cumulative loan borrowing against anticipated post-graduation income is the clearest way to borrow responsibly. A widely used benchmark is to keep total student loan debt below your expected first-year salary in your field. If you expect to earn 5,000 in your first year, borrowing 5,000 total is manageable; borrowing 0,000 creates payments that will constrain your finances significantly for a decade. Career salary data by major and institution is available on the Bureau of Labor Statistics website and through college career centers. Running this calculation honestly before each year of enrollment — not just before starting — prevents the gradual accumulation of debt beyond what your anticipated income can sustainably repay.",
    ],
    quiz: [
      {
        question: "What is the key difference between a grant and a loan?",
        options: [
          "Grants are only available to wealthy students",
          "Grants do not require repayment; loans must be repaid with interest",
          "Loans are always larger than grants",
        ],
        correctIndex: 1,
      },
      {
        question: "When comparing financial aid packages, what should you focus on first?",
        options: [
          "The total aid amount including all components",
          "The grant and scholarship amounts — the free money that does not need repayment",
          "The loan amount since that determines future payments",
        ],
        correctIndex: 1,
      },
      {
        question: "What is the Pell Grant?",
        options: [
          "A federal loan for graduate students",
          "A federal grant for students with demonstrated financial need that does not require repayment",
          "A scholarship from private foundations",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cc-1618-05",
    title: "Work-Study Programs: Earning While Learning",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Work-study programs provide federally funded part-time employment at or near your college — reducing reliance on loans.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "briefcase",
    body: [
      "Federal Work-Study (FWS) is a financial aid program providing part-time employment opportunities to eligible students at their college or at nearby nonprofit or government employers. Work-study jobs are typically on-campus — library, research labs, dining, administrative offices — or off-campus at community service organizations. They are designed to accommodate student schedules.",
      "Work-study funds are listed on your financial aid award letter as an amount you are eligible to earn — not an automatic payment. You must apply for and obtain a qualifying job, and you earn the money through work. The income can be used for education expenses, reducing the need for loans.",
      "An important distinction: work-study income is still taxable, but unlike non-work-study jobs, it does not count against your financial need calculation for the following year's FAFSA in the same way. This makes it one of the more financially favorable ways to earn income while in college. If your aid package includes work-study eligibility, pursuing a qualifying job is almost always worthwhile.",
      "The work-study experience long-term professional value often exceeds its immediate financial value. Supervisors in campus work-study positions frequently serve as professional references for first jobs after graduation — a category of reference that many recent graduates lack. On-campus work-study jobs in departments related to your field of study provide direct professional experience and networking access that off-campus jobs do not offer. Treating work-study as a professional engagement rather than a casual source of spending money — arriving on time, maintaining quality work, asking substantive questions — creates a track record that can open doors well beyond the modest hourly wage.",
    ],
    quiz: [
      {
        question: "What is Federal Work-Study?",
        options: [
          "A program paying students to study instead of working",
          "A financial aid program providing part-time employment opportunities to eligible students",
          "A loan repayment program for graduates",
        ],
        correctIndex: 1,
      },
      {
        question: "How do you receive work-study funds?",
        options: [
          "Automatically deposited at the start of each semester",
          "By finding and working in a qualifying job, earning the funds through work",
          "Requested from your financial aid office each month",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is work-study income favorable compared to other employment for college students?",
        options: [
          "Work-study income is not taxable at all",
          "It does not count against your financial need calculation the same way as regular income",
          "Work-study jobs always pay higher wages than non-work-study positions",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "lib-cc-1618-06",
    title: "Budgeting for Your First College Semester",
    ageGroup: "16-18",
    category: "Planning",
    summary: "The first semester of college brings new financial independence — having a clear budget prevents the common pattern of running out of money before it ends.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "pie-chart",
    body: [
      "College is often the first time students manage money completely independently — with a larger lump sum (financial aid disbursements, savings) and fewer external constraints. This combination leads to a predictable pattern: overspending in the first months and struggling financially by spring. A budget built before the semester begins prevents this.",
      "Start your college budget by listing all available funds for the semester — aid disbursements, savings, family contributions, and any part-time income. Then list fixed costs: tuition and fees (already covered), housing if off-campus, required meal plan, books and supplies. Subtract fixed costs from available funds to determine what remains for personal spending over the semester.",
      "Divide the remaining amount by the number of weeks in the semester to get a weekly spending budget. This weekly number is your guide for food beyond the meal plan, social activities, transportation, and entertainment.",
      "The first semester of college is a high-risk period for financial habits because it involves simultaneous exposure to new freedom, social pressure, and unfamiliar financial environments — often without established spending patterns or accountability structures. Students who arrive with a written monthly budget and track spending weekly are significantly less likely to exhaust funds before the semester ends. A simple rule: before spending discretionary money, check your remaining balance against your budget for the month. If you are on track, spend freely within your plan. If you are behind your budget, identify one discretionary category to cut immediately rather than hoping to catch up later in the semester.",
    ],
    quiz: [
      { question: "What is the most common first-semester financial mistake?", options: ["Saving too much of the semester funds", "Overspending early and running short later in the semester", "Not applying for enough financial aid"], correctIndex: 1 },
      { question: "How do you calculate a weekly spending budget for college?", options: ["Divide your total aid by 52", "Divide remaining funds after fixed costs by the number of weeks in the semester", "Use the same amount as your high school allowance"], correctIndex: 1 },
      { question: "What should you list first when building a college semester budget?", options: ["All social events you plan to attend", "All available funds, then all fixed costs", "Only your tuition and housing"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-cc-1618-07",
    title: "Saving on Textbooks Without Sacrificing Grades",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Textbook costs can reach $1,000 or more per year — smart sourcing strategies cut this dramatically without affecting academic performance.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "Textbooks are one of the most overpriced items in the college experience, with new editions sometimes costing $200 to $300 per book. Publishers release new editions frequently, often with minimal changes, specifically to eliminate the used-book market. Understanding this helps you approach textbooks strategically rather than automatically buying new.",
      "Before purchasing any textbook, check: your college library (often holds course reserves you can use for free), rental platforms like Chegg or VitalSource, used book marketplaces, older editions (often nearly identical and dramatically cheaper), and free PDF versions where legally available through your library's digital access. Many professors also place their own copies on library reserve.",
      "Wait until after the first class meeting before buying any textbook — professors often indicate which books are truly essential versus merely recommended. Buying recommended books that are rarely referenced is a common waste. Coordinating with classmates to share books or rotate access is another effective cost-reduction strategy.",
      "International editions of textbooks are legally sold, often contain identical content, and are frequently priced at 50% to 80% below the US retail price. While pagination and problem numbering sometimes differ slightly from domestic editions, the core content is usually identical — confirming this with your professor before purchasing eliminates the risk. Older editions — typically one or two versions behind the current — are another cost-reduction strategy, as content in most disciplines changes minimally between editions. Between international editions, older editions, library reserves, and digital rentals, it is frequently possible to reduce textbook costs by 70% to 90% without compromising academic performance.",
    ],
    quiz: [
      { question: "Why do publishers release new textbook editions frequently?", options: ["Because course content changes dramatically each year", "To eliminate the used-book market and force students to buy new", "Because printing technology improves each year"], correctIndex: 1 },
      { question: "When is the best time to purchase a textbook for a course?", options: ["Before the semester starts for maximum preparation", "After the first class meeting to confirm it is truly necessary", "At the bookstore during orientation"], correctIndex: 1 },
      { question: "What is a free textbook resource many colleges offer?", options: ["A monthly textbook stipend", "Library course reserves where professors place their own copies", "A government textbook voucher program"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-cc-1618-08",
    title: "Credit Cards in College: A Careful Approach",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Credit cards are heavily marketed to college students — the habits formed in college often define a person's financial life for years afterward.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "credit-card",
    body: [
      "Credit card companies actively market to college students because college is when many people form their first credit habits — and those habits tend to persist. An 18-year-old who learns to carry a balance in college often struggles with credit card debt throughout their twenties. The opposite is equally true: students who use credit responsibly in college arrive at adulthood with strong credit and good habits.",
      "If you use a credit card in college, apply the same rules as always: charge only what you can pay in full each month, never exceed 30% of your credit limit, pay on or before the due date without exception. The temptation to overspend is heightened in college — social pressure, dining out, travel, events — making disciplined habits more critical, not less.",
      "If you do not trust yourself to manage a credit card responsibly in college, a debit card is a completely acceptable alternative. Building credit can wait until you have demonstrated the financial discipline to handle it. No credit history is significantly better than a damaged credit history from college overspending.",
      "The Credit CARD Act of 2009 specifically restricts credit card marketing to college students and requires adults under 21 to demonstrate independent income or have a co-signer to obtain a card. This regulation exists because of a documented pattern of aggressive marketing that left many graduates with significant credit card debt on top of student loans. Despite the regulation, card companies continue marketing through alumni associations, online advertising, and campus channels. The intent of the law was to ensure that young cardholders have demonstrated financial capacity before accessing credit. Taking that intent seriously — treating your first card as a responsibility rather than a resource — is the mindset that leads to credit building rather than credit damage.",
    ],
    quiz: [
      { question: "Why do credit card companies specifically target college students?", options: ["College students have the highest incomes of any age group", "College is when people form credit habits that often persist throughout their adult lives", "College students are required by law to have credit cards"], correctIndex: 1 },
      { question: "What is an acceptable alternative if you do not trust yourself with a credit card in college?", options: ["Using only cash for every purchase", "A debit card — no credit history is better than a damaged one", "Borrowing money from friends"], correctIndex: 1 },
      { question: "What makes credit card discipline harder in college than in other life stages?", options: ["Interest rates are higher for students", "Heightened social pressure and spending temptations increase the risk of overspending", "Credit limits are always higher for students"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-cc-1618-09",
    title: "How 529 Plans Save for Education",
    ageGroup: "16-18",
    category: "Planning",
    summary: "529 plans are tax-advantaged savings accounts specifically for education — understanding them helps you and your family maximize savings.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "save",
    body: [
      "A 529 plan is a state-sponsored, tax-advantaged savings account designed for education expenses. Contributions grow tax-free, and withdrawals for qualified education expenses — tuition, fees, housing, books, and more — are completely tax-free. Many states also offer a state income tax deduction for contributions, creating an immediate additional benefit.",
      "529 plans can be used at any accredited college or university nationwide, and recent law changes expanded eligibility to include K-12 tuition (up to $10,000 per year) and student loan repayment (up to $10,000 lifetime). Funds can also be transferred to another family member's 529 if the original beneficiary does not use them — making 529s flexible family education savings tools.",
      "If you have a 529 plan in your name, understanding what counts as a qualified expense helps you use it correctly. Non-qualified withdrawals (for non-education expenses) are subject to income tax plus a 10% penalty on the earnings portion. Using 529 funds correctly maximizes the tax benefits and avoids unnecessary penalties.",
      "If you have younger siblings whose college savings have been invested in a 529 plan, understanding how that money works can help your family optimize its use. Funds from a 529 can be used at any accredited institution in the US, including trade schools and community colleges, and can be transferred between family members without penalty. Starting in 2024, unused 529 funds can also be rolled over into a Roth IRA for the beneficiary, subject to annual contribution limits — eliminating the previous concern about over-saving for education. If your family has a 529 for you with remaining funds after graduation, those funds could seed your Roth IRA for up to five years, directly transferring the tax-advantaged status of education savings into retirement savings.",
    ],
    quiz: [
      { question: "What tax advantage does a 529 plan provide?", options: ["Contributions are always tax-deductible federally", "Growth and qualified education withdrawals are completely tax-free", "The government matches contributions up to 100%"], correctIndex: 1 },
      { question: "What happens if a 529 beneficiary does not use the funds?", options: ["The funds are forfeited to the state", "The funds can be transferred to another family member's 529", "The account must be closed immediately"], correctIndex: 1 },
      { question: "What happens if you withdraw 529 funds for non-education expenses?", options: ["Nothing — 529 funds can be used for anything", "The earnings are subject to income tax plus a 10% penalty", "The account is permanently closed"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-cc-1618-10",
    title: "Comparing Financial Aid Award Letters",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Financial aid award letters use inconsistent formats that make direct comparison difficult — knowing how to decode them prevents costly mistakes.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "When acceptance letters arrive, they are accompanied by financial aid award letters showing what each school is offering. These letters are not standardized — each school presents information differently, and some package loans and work-study alongside grants in ways that obscure the true cost. Comparing them accurately requires decoding each one carefully.",
      "To compare award letters properly: identify the total cost of attendance (COA) for each school, subtract all free money (grants and scholarships only — not loans or work-study), and calculate the net cost you must cover. This net cost — not the headline aid number — is what you compare across schools.",
      "If a school you are excited about offers a less generous package than a comparable school, you can appeal your aid offer. Contact the financial aid office, explain that you have received a more favorable offer from a comparable institution, and ask whether they can reconsider. Many schools will negotiate, particularly if you have a competitive offer in hand.",
      "Negotiating a better financial aid package is a legitimate and often successful strategy that many families do not pursue because they are unaware it is possible. After receiving award letters from multiple schools, contacting the financial aid office of your preferred school with competing offers in hand and requesting a re-evaluation is entirely appropriate. Colleges with similar academic profiles regularly match or partially match each other offers, particularly when the student has demonstrated genuine interest. Framing the conversation around your preference for the school combined with a specific financial constraint — rather than as a negotiation tactic — is more effective. A professionally written appeal documenting your situation can result in thousands of dollars in additional grant funding.",
    ],
    quiz: [
      { question: "Why are financial aid award letters difficult to compare directly?", options: ["They are written in different languages", "Schools use different formats and often mix loans with grants in confusing ways", "They are only available in print format"], correctIndex: 1 },
      { question: "What is the correct way to calculate your true net cost from an aid letter?", options: ["Total aid minus your family's expected contribution", "Total cost of attendance minus grants and scholarships only — not loans or work-study", "The total aid package divided by four years"], correctIndex: 1 },
      { question: "What should you do if your top-choice school offers less aid than a comparable school?", options: ["Accept whatever is offered without question", "Contact the financial aid office and ask them to reconsider based on competing offers", "Immediately enroll at the school with the better offer"], correctIndex: 1 },
    ],
  },

  // --- Insurance Basics (10) ---
  {
    id: "lib-ins-1618-01",
    title: "Why Insurance Exists and How It Works",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Insurance is a financial tool for managing risk — understanding its core mechanics makes every insurance decision clearer.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "shield",
    body: [
      "Insurance is a contract where you pay regular amounts (premiums) to an insurer in exchange for financial protection against specific losses. The insurer pools premiums from many customers and uses that pool to pay claims when covered losses occur. The fundamental principle is risk-sharing: instead of one person bearing the full cost of a catastrophic event, that cost is distributed across many people's small, regular contributions.",
      "Insurance is most valuable for losses that would be financially catastrophic — a serious accident, a major illness, a house fire, a lawsuit. For smaller, affordable losses, insurance is often not cost-effective because the administrative costs built into premiums make it cheaper to self-insure (pay out of pocket) for frequent, small risks.",
      "The decision to buy insurance is always a cost-benefit analysis: how much does the premium cost versus how much financial protection do I get? Coverage you cannot afford to self-insure — car accidents, medical emergencies, large property losses — is the clearest case for insurance. Excessive coverage for risks you could easily handle personally is often wasted money.",
      "Critically evaluating insurance offers requires understanding the difference between genuine insurance and extended warranties or service contracts. Extended warranties on electronics, appliances, and vehicles are rarely worth the cost: they typically exclude the most common failure types, have complex claim processes, and are priced to be profitable for the seller rather than beneficial for the buyer. In contrast, genuine catastrophe insurance — health, auto liability, renter coverage — protects against outcomes that would be financially devastating without coverage. The rule is: insure against what you cannot afford to lose or pay for out of pocket, and skip coverage for things you can reasonably self-insure through savings.",
    ],
    quiz: [
      { question: "What is the fundamental principle of how insurance works?", options: ["The government pays claims on behalf of insurers", "Risk-sharing — many people's small premiums pool to cover few people's large losses", "Insurance companies invest your premiums and return them with interest"], correctIndex: 1 },
      { question: "For which types of losses is insurance most valuable?", options: ["Small, frequent losses you can easily afford", "Catastrophic losses that would be financially devastating without coverage", "Any loss regardless of size"], correctIndex: 1 },
      { question: "What is 'self-insuring' a risk?", options: ["Buying your own insurance policy directly", "Choosing to pay out of pocket for manageable risks rather than paying insurance premiums", "Having multiple insurance policies for one risk"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-02",
    title: "Car Insurance: What Every Driver Needs to Know",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Car insurance is legally required in most states and can be one of the largest expenses for young drivers — understanding your coverage prevents costly surprises.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "truck",
    body: [
      "Car insurance for 16 to 18-year-olds is expensive — often $1,500 to $3,000 per year as an individual policy — because statistical data shows young drivers have higher accident rates. Being added to a parent's policy is typically cheaper than an independent policy. Maintaining a good driving record and good grades (insurers often discount for honor roll students) can reduce premiums significantly.",
      "Key coverage types: liability coverage pays for damage you cause to others (legally required in most states); collision coverage pays for your car's damage in an accident; comprehensive covers non-collision damage like theft, weather, or vandalism; and uninsured motorist coverage protects you if you are hit by someone without insurance.",
      "The deductible — the amount you pay before insurance covers the rest — directly affects your premium. A higher deductible means lower monthly premiums but more out-of-pocket if you file a claim. For an older, lower-value car, it sometimes does not make sense to carry collision and comprehensive if the deductible approaches the car's value.",
      "Your driving record is the most controllable factor affecting your car insurance premium over time. A single at-fault accident can increase premiums by 30% to 50% for three years in most states — a cumulative cost that significantly exceeds any reasonable benefit. Defensive driving habits, avoiding distracted driving, and obeying traffic laws are therefore direct financial strategies, not just safety measures. Some insurers offer usage-based programs that track driving behavior through an app and reward safe driving with discounts of up to 30%. If you are a low-mileage, careful driver, opting into these telematics programs can provide meaningful premium reductions while reinforcing habits that keep your long-term insurance costs low.",
    ],
    quiz: [
      { question: "Why is car insurance so expensive for teen drivers?", options: ["Teen drivers are legally required to buy premium coverage", "Statistical data shows young drivers have significantly higher accident rates", "Insurance companies are required to charge teens more by law"], correctIndex: 1 },
      { question: "What does liability coverage pay for?", options: ["Damage to your own car in an accident", "Damage you cause to other people or their property", "Medical bills for your own injuries"], correctIndex: 1 },
      { question: "How does a higher deductible affect your car insurance premium?", options: ["Higher deductible means higher premiums", "Higher deductible means lower monthly premiums but more out-of-pocket at claim time", "Deductibles have no effect on premiums"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-03",
    title: "Health Insurance for Young Adults",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Health insurance is essential financial protection — young adults can stay on a parent's plan until 26 and should understand their options.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "heart",
    body: [
      "Health insurance pays for medical expenses — doctor visits, hospital stays, prescriptions, surgeries, and preventive care. Without health insurance, a single emergency room visit can cost thousands of dollars, and a serious illness or injury can result in medical bills that take years to resolve. Health insurance is essential protection even for young, healthy people.",
      "Under the Affordable Care Act, young adults can remain on a parent's health insurance plan until age 26. If you are covered this way, understand what your coverage includes: in-network providers, deductibles, copays, and any restrictions. Using out-of-network providers often results in much higher costs.",
      "If you are not covered by a parent's plan, options include: employer-provided insurance (if working full-time), college student health plans, or marketplace plans through HealthCare.gov. Medicaid may also be available depending on your income. Going without health insurance to save money is financially dangerous — one unexpected illness or accident can create debt that takes years to overcome.",
      "Health sharing ministries and short-term health plans are sometimes marketed as lower-cost alternatives to ACA-compliant insurance, but they carry significant risks that young adults should understand before enrolling. Health sharing ministries are not regulated as insurance, are not required to cover pre-existing conditions, and their sharing obligations are often discretionary. Short-term plans typically exclude pre-existing conditions, mental health coverage, and preventive care, and can impose lifetime benefit caps. If a serious illness or injury occurs, these plans may leave you with tens of thousands of dollars in uncovered medical bills. ACA marketplace plans, particularly with premium tax credits, often compare favorably in total cost when the full coverage picture is considered.",
    ],
    quiz: [
      { question: "Until what age can young adults stay on a parent's health insurance plan?", options: ["18", "21", "26"], correctIndex: 2 },
      { question: "What financial risk does going without health insurance create?", options: ["Minor inconvenience for routine check-ups", "Potentially devastating medical debt from a single emergency", "Only affects very unhealthy people"], correctIndex: 1 },
      { question: "What is an 'in-network' provider in a health insurance context?", options: ["A doctor who works inside a hospital network", "A healthcare provider who has contracted with your insurer for lower negotiated rates", "Any doctor you personally prefer"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-04",
    title: "Renter's Insurance: Protecting Your Belongings",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Renter's insurance is inexpensive and covers your belongings against theft, fire, and accidents — most college students and young renters skip it unnecessarily.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "home",
    body: [
      "If you rent an apartment or live in a college dorm with your own belongings, renter's insurance protects those possessions against theft, fire, water damage, and other covered losses. A landlord's insurance covers the building — not your belongings inside it. Without renter's insurance, losing everything to a fire or theft means replacing it all at your own expense.",
      "Renter's insurance is remarkably affordable — typically $10 to $20 per month for $20,000 to $30,000 in personal property coverage. It also typically includes liability protection (covering accidents that injure guests in your space) and loss of use coverage (helping pay for temporary housing if your rental becomes uninhabitable). The value-to-cost ratio is among the best of any insurance product.",
      "To get accurate coverage, make an inventory of your belongings — laptop, phone, furniture, clothing, gaming equipment — and their estimated replacement value. This inventory also makes filing a claim easier and faster if you ever need to. Keep the inventory backed up digitally, outside your home, so it survives any event that damages your property.",
      "The liability coverage component of renter insurance is often underappreciated relative to personal property protection. If a guest is injured in your apartment and sues you, or if you accidentally cause water damage to a neighbor unit, your personal assets and future wages could be at legal risk without liability coverage. Renter insurance liability limits of 00,000 are standard, and increasing to 00,000 typically costs only a few dollars more per month. For young adults beginning to accumulate assets — electronics, furniture, a car — the cost-to-protection ratio of renter insurance is among the best in the insurance market. A policy providing 0,000 in personal property coverage and 00,000 in liability can cost less per month than the price of a streaming subscription.",
    ],
    quiz: [
      { question: "What does a landlord's insurance policy cover?", options: ["Your personal belongings inside the apartment", "The building structure — not your personal property", "Both the building and all tenants' belongings"], correctIndex: 1 },
      { question: "What is a typical monthly cost for renter's insurance?", options: ["$100 to $150 per month", "$10 to $20 per month", "$50 to $75 per month"], correctIndex: 1 },
      { question: "Besides personal property, what else does renter's insurance typically cover?", options: ["Your car and any vehicles on the property", "Liability protection and loss of use if your rental becomes uninhabitable", "Medical insurance for all household members"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-05",
    title: "Deductibles and Premiums: The Key Terms",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Understanding how deductibles, premiums, and copays interact helps you choose the right coverage level for your situation.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "A premium is the regular payment you make for insurance coverage — monthly, quarterly, or annually. You pay it regardless of whether you ever file a claim. A deductible is the amount you pay out of pocket before your insurance begins covering a loss. If your car insurance has a $1,000 deductible and you have an $800 accident, insurance pays nothing — you cover it entirely.",
      "Premiums and deductibles move in opposite directions: choosing a higher deductible lowers your premium (you take more risk), and choosing a lower deductible raises your premium (insurance takes more risk). The right balance depends on your financial situation — specifically, whether you could comfortably pay the deductible if needed.",
      "Copays and coinsurance are additional cost-sharing mechanisms in health insurance. A copay is a fixed amount you pay per visit (e.g., $25 per doctor visit). Coinsurance is a percentage you pay after the deductible (e.g., you pay 20%, insurance pays 80%). Out-of-pocket maximums cap the total you can pay in a year — after reaching it, insurance covers 100% for the rest of the year.",
      "Out-of-pocket maximums are the most important health insurance term that new enrollees frequently overlook. The out-of-pocket maximum is the total amount you will pay in a year before the insurance company covers 100% of remaining costs — typically between ,000 and ,000 for individual plans. For a healthy young adult with minimal healthcare usage, a high-deductible plan with a low premium makes mathematical sense most years. But in a year with a serious illness or injury, the out-of-pocket maximum is the actual ceiling on your personal exposure. Comparing plans based on premium alone without considering the out-of-pocket maximum leads to selecting coverage that appears cheaper but leaves you exposed to significantly higher costs during the health events that matter most.",
    ],
    quiz: [
      { question: "What is an insurance premium?", options: ["The amount you pay when filing a claim", "The regular payment for coverage regardless of whether you file a claim", "The maximum insurance will pay on a claim"], correctIndex: 1 },
      { question: "What happens if a loss is smaller than your deductible?", options: ["Insurance pays the full loss", "You pay the entire loss yourself — insurance covers nothing until the deductible is met", "Insurance pays half and you pay half"], correctIndex: 1 },
      { question: "What does an out-of-pocket maximum do in health insurance?", options: ["Caps how much insurance will pay per year", "Caps how much you pay per year — after reaching it, insurance covers 100%", "Sets the minimum you must pay per visit"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-06",
    title: "How to File an Insurance Claim",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Filing a claim correctly and promptly protects your rights and maximizes the coverage you receive.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "check-circle",
    body: [
      "When a covered loss occurs — car accident, apartment theft, medical procedure — filing a claim is how you access the coverage you have been paying for. The process starts immediately after the loss: document everything thoroughly with photos and written descriptions, gather all relevant information, and contact your insurance company promptly. Most policies have deadlines for reporting claims.",
      "For auto accidents: exchange information with all parties (name, license, insurance, license plate), document the scene with photos before vehicles move if safe to do so, call the police if there are injuries or significant damage, and contact your insurer before leaving the scene if possible. Do not admit fault — let the insurers determine liability.",
      "Keep records of all communication with your insurer during a claim — the date, name of the representative, and what was discussed. If a claim is denied and you believe it should be covered, you have the right to appeal. Independent state insurance commissioners also receive and investigate consumer complaints against insurers.",
      "Documentation before, during, and after a claim significantly affects outcomes. Creating a home inventory — photos or video of your belongings with serial numbers and approximate values — is essential for renter or homeowner insurance claims and takes only a few hours. Storing this inventory in cloud storage ensures it survives any physical disaster affecting the home. When a loss occurs, document everything with time-stamped photos before any cleanup or repair. If an adjuster estimate seems too low, you have the right to request a second inspection, hire a public adjuster who works for you rather than the insurer, or escalate through your state insurance commissioner office. Most underpaid claims result from inadequate documentation, not from insurers acting in bad faith.",
    ],
    quiz: [
      { question: "What should you do immediately after a covered loss?", options: ["Wait to see if the loss resolves itself", "Document thoroughly with photos and descriptions and contact your insurer promptly", "Only contact insurance if the loss exceeds $1,000"], correctIndex: 1 },
      { question: "Why should you not admit fault at an auto accident scene?", options: ["Admitting fault is required by law in most states", "Fault determination belongs to the insurers — admissions can complicate the process", "The other driver might get angry"], correctIndex: 1 },
      { question: "What can you do if your insurance claim is denied?", options: ["Nothing — all claim denials are final", "Appeal the decision or file a complaint with your state's insurance commissioner", "Immediately cancel your policy"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-07",
    title: "Staying on Your Parents' Insurance Plan",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Remaining on family insurance during your transition to adulthood is often the most cost-effective option available to young adults.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "users",
    body: [
      "For health insurance, the ACA allows young adults to remain on a parent's plan until age 26, regardless of student status, marital status, or whether you live with your parents. This is often the best health insurance option available because family plans spread costs, and adding a young adult to an existing plan is typically far cheaper than buying individual coverage.",
      "For car insurance, remaining on a parent's policy while living at home and primarily using a family vehicle is also usually less expensive than an individual policy. Once you move out and own your own vehicle, getting your own policy becomes necessary — but staying on a family policy while circumstances allow is a legitimate cost-saving measure.",
      "As you approach situations where you will no longer be covered by family insurance — aging out at 26 for health, moving and buying your own car, getting a job that offers coverage — research your options well in advance. Losing coverage unexpectedly leaves gaps that can be expensive to fill and temporarily leave you unprotected.",
      "Marketplace plans through healthcare.gov or your state exchange are accessed during Open Enrollment each November to December, or through a Special Enrollment Period triggered by qualifying life events — losing employer coverage, turning 26, moving to a new coverage area, or getting married. Missing both enrollment windows means you may be uninsured until the next Open Enrollment Period, with limited exceptions. Setting a calendar reminder for November 1st each year ensures you are prepared to review your coverage situation during Open Enrollment. Young adults leaving parental coverage at 26 face a transition that is manageable with preparation: research marketplace options three months in advance, compare plans on total cost rather than just premium, and verify your preferred providers are in-network before selecting a plan.",
    ],
    quiz: [
      { question: "Until what age can young adults remain on a parent's health plan under the ACA?", options: ["18", "24", "26"], correctIndex: 2 },
      { question: "Why is staying on a parent's health insurance plan often the best option for young adults?", options: ["Parents are required by law to provide insurance until 30", "Family plans spread costs, making adding a young adult significantly cheaper than individual coverage", "Individual plans are illegal for people under 25"], correctIndex: 1 },
      { question: "When should you start researching new insurance options before losing family coverage?", options: ["The day you lose coverage", "Well in advance — gaps in coverage can be expensive and leave you unprotected", "Only after you have found a full-time job"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-08",
    title: "Life Insurance: Is It Too Soon to Think About?",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Life insurance is rarely necessary for healthy single young adults with no dependents — understanding who truly needs it prevents unnecessary spending.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "Life insurance pays a benefit to named beneficiaries when the insured person dies. Its primary purpose is to replace income for people financially dependent on the insured — children, a spouse, or others who rely on your earnings. For a healthy single person in their late teens or early twenties with no dependents, life insurance is almost never necessary.",
      "The argument sometimes made for buying life insurance young is that premiums are lowest when you are young and healthy. While true, it ignores that you may not need coverage for decades — paying premiums for 20 years before any coverage is actually needed is rarely the optimal financial choice for young adults without dependents.",
      "Life insurance becomes genuinely important when you have dependents — a child, a spouse who relies on your income, or a parent who depends on your financial support. At that point, term life insurance (coverage for a specific period like 20 or 30 years) is typically the most appropriate and cost-effective option. Evaluate the need when your circumstances create actual financial dependents.",
      "The underwriting process for life insurance includes a medical exam that evaluates your current health status. Chronic conditions, family health history, and lifestyle factors all affect your insurability and premium rates. For most healthy young adults, qualifying for preferred or preferred-plus rates — the lowest premium tiers — is realistic. These rates lock in at application and do not increase due to subsequent health changes as long as premiums are paid. If you develop a significant health condition in your 30s or 40s and then apply for life insurance, you may face substantially higher rates or declination. Locking in coverage while young and healthy is therefore a financial strategy, not just a protection measure — particularly relevant for anyone with a family health history of conditions that typically emerge in middle age.",
    ],
    quiz: [
      { question: "What is the primary purpose of life insurance?", options: ["To grow wealth tax-free over time", "To replace income for people financially dependent on the insured", "To pay off the insured person's debts at death"], correctIndex: 1 },
      { question: "Who most needs life insurance?", options: ["Healthy single people with no dependents", "People with dependents who rely on their income", "Everyone regardless of financial situation"], correctIndex: 1 },
      { question: "What is term life insurance?", options: ["Insurance covering you for your entire lifetime", "Coverage for a specific period like 20 or 30 years — typically the most cost-effective option", "Insurance that expires annually and must be renewed"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-09",
    title: "Dental and Vision Coverage Explained",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Dental and vision insurance are typically sold separately from health insurance — understanding what they cover helps you decide whether they are worth it.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "award",
    body: [
      "Dental and vision insurance are separate products from health insurance and operate differently. Dental insurance typically covers preventive care (cleanings and exams, usually at 100%), basic care (fillings, at 70-80%), and major care (crowns, root canals, at 50%) up to an annual maximum — often $1,000 to $2,000. Vision insurance typically covers one eye exam per year and a fixed allowance for frames or contacts.",
      "For young adults with healthy teeth and eyes, dental and vision insurance are sometimes not cost-effective when purchased individually — the premiums may approach or exceed the typical annual benefit. However, if your employer offers them as part of a benefits package at low or no additional cost, accepting them is almost always worthwhile.",
      "Without dental insurance, preventive care is still worth paying out of pocket — a cleaning and exam typically costs $100 to $200 and prevents much more expensive problems. Many dental schools offer services at significantly reduced prices while maintaining high quality. For vision, discount retailers often offer exams and quality glasses at lower prices than traditional optical shops.",
      "Maintaining dental health is a significant factor in overall health and has downstream financial implications. Untreated cavities lead to root canals; untreated root canals can lead to extractions; missing teeth can require implants costing ,000 to ,000 each. A twice-yearly cleaning that costs 00 to 00 out of pocket — or is fully covered by dental insurance — can prevent thousands of dollars in restorative work over a lifetime. Similarly, vision exams catch conditions like glaucoma and macular degeneration early, when treatment costs far less and outcomes are better. Even without dental and vision insurance, budgeting for these routine preventive expenses as planned annual costs is far less expensive than the alternative of deferred care and emergency treatment.",
    ],
    quiz: [
      { question: "What does dental insurance typically cover at 100%?", options: ["Major procedures like root canals", "Preventive care — cleanings and exams", "All dental work with no out-of-pocket cost"], correctIndex: 1 },
      { question: "When does individual dental insurance tend to not be cost-effective?", options: ["When you have perfect teeth", "When premiums approach or exceed typical annual benefits you use", "Dental insurance is always cost-effective for everyone"], correctIndex: 1 },
      { question: "Why is paying out of pocket for dental cleanings worth doing even without insurance?", options: ["It is required by law in most states", "Preventive care prevents much more expensive problems — the cost is low relative to the benefit", "Dental offices give large discounts to uninsured patients"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ins-1618-10",
    title: "How to Compare Insurance Quotes",
    ageGroup: "16-18",
    category: "Basics",
    summary: "Insurance prices for the same coverage vary significantly between companies — comparison shopping is one of the highest-value financial activities for new insurance buyers.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "layers",
    body: [
      "Insurance premiums for identical coverage can vary by 30% to 100% between companies for the same person. Getting multiple quotes before purchasing any insurance policy — particularly auto and renter's insurance — consistently results in meaningful savings. Most insurers provide free online quotes in minutes.",
      "When comparing quotes, ensure you are comparing equivalent coverage: the same coverage types, same coverage limits, and same deductibles. A quote that appears 40% cheaper may have significantly lower liability limits or higher deductibles that explain the price difference. Comparing apples to apples requires deliberate attention to the details.",
      "Beyond price, consider the insurer's financial strength rating (available from agencies like AM Best) and customer service reputation. A cheap policy from an insurer with poor claims handling can cost you more in the long run than a slightly more expensive policy from a company that pays claims promptly and fairly. Ideally you want both a competitive price and a strong reputation.",
      "Insurance agent compensation structure affects the recommendations you receive. Captive agents represent a single insurer and can only offer that company products. Independent agents represent multiple carriers and can compare on your behalf — but earn commission on the policies they sell, creating an incentive to recommend higher-premium products. Fee-only insurance consultants charge you directly and have no commission incentive. For complex coverage needs — multiple properties, a small business, or unusual circumstances — the objectivity of a fee-only advisor may be worth the cost. For standard personal coverage like auto and renter insurance, using multiple comparison sites, getting direct quotes from major insurers, and asking an independent agent to compete against those quotes is a reliable process for finding competitive coverage.",
    ],
    quiz: [
      { question: "How much can premiums vary for identical coverage between insurance companies?", options: ["About 1% to 2%", "30% to 100% for the same person and coverage", "Prices are set by law and cannot vary"], correctIndex: 1 },
      { question: "What must you ensure when comparing insurance quotes from different companies?", options: ["That all companies are based in your state", "That you are comparing equivalent coverage levels, limits, and deductibles", "That all quotes come on the same day"], correctIndex: 1 },
      { question: "Besides price, what should you evaluate when choosing an insurer?", options: ["The insurer's social media following", "Financial strength rating and customer service reputation for claims handling", "How long the company has been in business"], correctIndex: 1 },
    ],
  },

  // --- Career and Income (10) ---
  {
    id: "lib-car-1618-01",
    title: "How to Negotiate Your Starting Salary",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Negotiating your starting salary is one of the highest-return financial actions you can take — even a small increase compounds significantly over a career.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "trending-up",
    body: [
      "Most employers expect salary negotiation and build room into initial offers. Accepting the first offer without negotiating often leaves 5% to 15% in potential income on the table. On a $45,000 starting salary, a successful 10% negotiation means $4,500 more per year — and because raises are often percentage-based, a higher starting salary compounds throughout your career.",
      "Effective negotiation requires preparation: research the market salary for the role in your location (using resources like the Bureau of Labor Statistics, Glassdoor, LinkedIn Salary, or industry salary surveys), articulate why your specific skills and experience justify the higher number, and make a specific counter-offer rather than a vague request for more.",
      "The mechanics: after receiving an offer, express enthusiasm for the role, then say something like 'Based on my research and the skills I bring, I was hoping for a salary closer to $X. Is there flexibility there?' Silence after making your ask is powerful — let the employer respond. Most will either meet your number, split the difference, or explain why the offer is firm.",
      "Negotiating in writing creates a durable record and removes the discomfort of real-time verbal pressure. After a verbal offer, responding via email with your counteroffer gives you time to phrase your request carefully and gives the employer time to consult internally without the pressure of an immediate response. A well-structured email acknowledges the offer positively, cites your research on market rates and your specific qualifications, states your number clearly, and expresses genuine enthusiasm for the role. This approach is perceived as professional rather than aggressive, and it creates a written record of commitments made. If the employer accepts verbally but the written offer does not reflect the agreed terms, you have documentation to reference in resolving the discrepancy.",
    ],
    quiz: [
      { question: "Why does a higher starting salary compound throughout your career?", options: ["Employers are required to maintain starting salaries permanently", "Raises are often percentage-based, so a higher starting salary means larger dollar raises over time", "Starting salaries determine your lifetime tax rate"], correctIndex: 1 },
      { question: "What preparation is essential before salary negotiation?", options: ["A list of personal expenses you need to cover", "Market salary research for the role in your location", "Your full life financial plan"], correctIndex: 1 },
      { question: "What is the recommended approach after making a salary counter-offer?", options: ["Immediately lower your number if they hesitate", "Stay silent and let the employer respond — silence is powerful negotiating", "Repeat your number multiple times for emphasis"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-02",
    title: "Salary vs Hourly Pay: Understanding Both",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Salary and hourly pay structures have meaningfully different implications for your total compensation and work-life expectations.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "dollar-sign",
    body: [
      "Hourly pay means you are paid a fixed rate for each hour worked. If you work more than 40 hours per week, federal law requires overtime pay at 1.5x the regular rate for non-exempt employees. Your income varies with hours — more hours means more pay, but your earnings are not guaranteed if hours are reduced.",
      "Salary means you receive a fixed annual amount paid in regular installments regardless of exact hours worked in any given week. Salaried positions are often 'exempt' from overtime rules — meaning employers can require more than 40 hours without additional pay. This makes salary positions potentially higher-risk in terms of work-life balance.",
      "To compare an hourly rate to a salary, multiply the hourly rate by 2,080 (the number of working hours in a typical year). A $20/hour position equals approximately $41,600 annually. When evaluating salary offers, divide by 2,080 to get the effective hourly rate — then consider whether the benefits, stability, and growth potential justify any hourly rate difference from alternatives.",
      "Overtime eligibility is one of the most important practical differences between hourly and salaried classifications. Hourly employees are generally entitled to overtime pay at 1.5 times their hourly rate for hours worked beyond 40 in a week under the Fair Labor Standards Act. Most salaried employees classified as exempt are not entitled to overtime regardless of hours worked. However, employees earning below approximately 3,888 annually must be paid overtime even if classified as salaried. If you are asked to regularly work 50 or 60 hours per week as an exempt salaried employee, the effective hourly rate of your compensation drops accordingly. Understanding your classification and its implications for your actual compensation per hour worked is important context for evaluating any job offer.",
    ],
    quiz: [
      { question: "When are non-exempt hourly employees entitled to overtime pay?", options: ["After 8 hours in a single day", "After 40 hours in a work week — at 1.5x the regular rate", "After working 5 consecutive days"], correctIndex: 1 },
      { question: "What does 'exempt' mean for salaried employees regarding overtime?", options: ["They are exempt from paying income taxes", "They are not covered by overtime rules and employers can require more than 40 hours without additional pay", "They receive higher pay rates automatically"], correctIndex: 1 },
      { question: "How do you convert an hourly rate to an approximate annual salary?", options: ["Multiply the hourly rate by 52", "Multiply the hourly rate by 2,080 (working hours in a year)", "Multiply the hourly rate by 365"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-03",
    title: "Benefits Packages: More Than Just a Salary",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Employee benefits add significant value beyond salary — a complete compensation comparison must include all benefits.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "briefcase",
    body: [
      "Total compensation includes far more than salary: health insurance (employer contributions can be worth $5,000 to $20,000+ annually), retirement plan with employer matching (often 3% to 6% of salary in free money), paid time off, dental and vision insurance, life insurance, disability insurance, professional development allowances, and remote work flexibility. A job with lower salary but rich benefits often pays more in total than one with higher salary and minimal benefits.",
      "The 401(k) match is particularly valuable. If your employer matches 100% of your contribution up to 3% of salary, contributing 3% costs you $1,800 per year (on $60,000 salary) but adds $3,600 to your retirement account. Not contributing enough to capture the full match is effectively turning down free compensation.",
      "When comparing job offers, create a total compensation comparison: add salary, employer health insurance contribution (subtract what you would pay for comparable coverage independently), 401(k) match value, and the dollar value of other significant benefits. This complete picture often reveals that the higher-salary offer is not actually more valuable.",
      "Evaluating benefits requires calculating their monetary value and comparing them alongside salary. A job paying 5,000 with employer-paid health insurance worth 0,000 annually and a 5% 401(k) match offers total compensation near 8,000 or more. A competing offer at 2,000 with minimal benefits may provide lower total compensation. Salary comparisons without benefits comparisons routinely lead candidates to accept nominally higher-paying offers that deliver less total value. Creating a simple benefits spreadsheet for each offer you receive — estimating the dollar value of each benefit — makes this analysis concrete and comparable, and often reveals that the offer with the lower salary number is actually the better financial deal.",
    ],
    quiz: [
      { question: "Why must benefits be included when comparing job offers?", options: ["Benefits are required by law to be equal at all employers", "Benefits like health insurance and 401(k) match can be worth tens of thousands of dollars annually", "Benefits are always the same regardless of employer"], correctIndex: 1 },
      { question: "What does 'leaving money on the table' mean regarding a 401(k) match?", options: ["Not investing in the stock market at all", "Not contributing enough to capture all the employer match — effectively refusing free compensation", "Withdrawing 401(k) funds before retirement"], correctIndex: 1 },
      { question: "What is the best way to accurately compare two job offers with different pay and benefits?", options: ["Focus only on the base salary number", "Create a total compensation comparison including salary plus all benefit values", "Choose the job with the better title"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-04",
    title: "Building Your Professional Network Early",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Professional networks built early — through school, internships, and jobs — become increasingly valuable as careers develop.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "users",
    body: [
      "Research consistently shows that the majority of jobs — estimates range from 70% to 85% — are filled through networking rather than public job postings. The people who know you and can vouch for your work ethic, character, and skills are your most powerful career resource. Building this network deliberately and early gives you a meaningful advantage.",
      "Professional networking does not require attending formal events. It starts with any adult who has observed your work: teachers who have seen your academic performance, employers you have worked for, coaches, mentors, family friends in interesting fields, and classmates who will be future colleagues. Maintaining these relationships — even with occasional brief updates — keeps the network alive.",
      "LinkedIn is the primary professional networking platform. Creating a profile before you need it (when job searching) allows you to build connections gradually and establish a professional online presence. Connect with professors, internship supervisors, and colleagues — your network is most valuable when it is large, diverse, and genuinely maintained.",
      "LinkedIn connection requests carry more weight when accompanied by a personalized note explaining the connection or reason for reaching out. Generic connection requests from strangers are often ignored; a brief, honest message — such as noting a shared interest, a mutual connection, or a specific article they wrote — is far more likely to result in an accepted connection and future interaction. After connecting, the most effective networkers provide value before requesting it: sharing relevant articles, congratulating on promotions, or making introductions between people who could benefit from knowing each other. Networking is most effective when it functions as genuine relationship-building over time rather than transactional contact collection before a job search begins.",
    ],
    quiz: [
      { question: "What percentage of jobs are estimated to be filled through networking rather than public postings?", options: ["About 10% to 20%", "70% to 85%", "Exactly 50%"], correctIndex: 1 },
      { question: "Who counts as part of your early professional network?", options: ["Only people with the same job you want", "Teachers, employers, coaches, mentors, and others who have observed your work and character", "Only people you met at formal networking events"], correctIndex: 1 },
      { question: "When is the best time to create a LinkedIn profile?", options: ["Only when actively job searching", "Before you need it — early, so you can build connections gradually", "After getting your first professional job"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-05",
    title: "Creating Multiple Income Streams",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Relying on a single income source is financially fragile — building additional streams of income creates stability and accelerates wealth building.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "layers",
    body: [
      "A single job is a single point of failure — if you lose it, your income drops to zero. Multiple income streams reduce this vulnerability. For young adults, additional streams might include freelance work in your primary skill area, a part-time role in a different field, investment income (dividends, interest), rental income, or income from a creative project.",
      "The most sustainable additional income streams are those built on skills you already have rather than those requiring significant new investment or learning. A software developer who freelances on weekends, a writer who sells articles, or a graphic designer who takes occasional projects are all leveraging existing capabilities for additional income.",
      "Start small — one meaningful additional income source is better than attempting three simultaneously and doing none well. As your primary career stabilizes and your skills sharpen, additional streams can be added gradually. The goal is not to work constantly but to ensure your financial wellbeing does not rest on a single relationship with a single employer.",
      "The distinction between active and passive income matters for how you plan your time. Active income requires your ongoing effort — consulting, freelancing, a part-time job. Passive income requires an upfront investment of time or money but generates ongoing returns with minimal additional effort — dividends, rental income, royalties, a digital product purchased repeatedly. Most people start with active supplemental income because passive income requires capital or time to build. The strategic sequence is to use active side income to fund passive income development: freelance earnings invested in dividend stocks, a small rental property, or a digital product that generates revenue while you work your main job. Building toward this transition is a long-term process, but identifying it as a goal early creates intentional financial decisions.",
    ],
    quiz: [
      { question: "Why is relying on a single income source financially fragile?", options: ["Single sources always pay less than multiple sources", "If the single source disappears, your income drops to zero with no backup", "Single sources are taxed at higher rates"], correctIndex: 1 },
      { question: "What makes an additional income stream sustainable?", options: ["Building it on skills you already have rather than requiring major new investment", "Working as many hours as possible across all streams", "Finding income sources that pay more than your primary job"], correctIndex: 0 },
      { question: "What is the recommended approach to building additional income streams?", options: ["Start three streams simultaneously for maximum diversification", "Start with one meaningful additional source and add gradually as your situation stabilizes", "Only add income streams after retirement"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-06",
    title: "Freelancing Rates and Contracts",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Setting the right rate and using clear contracts protects your income and establishes professional credibility as a freelancer.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "Freelance rates should reflect your skill level, the market rate for your service, and the value you deliver to clients — not just your time. Research market rates on platforms like Upwork, industry salary surveys, and professional association resources. For specialized skills, rates can significantly exceed general labor market wages.",
      "A contract protects both you and your client. Even a simple written agreement covering scope of work (exactly what you will deliver), timeline, payment amount and schedule, and what happens if scope changes prevents the most common freelance disputes. Many clients respect and expect contracts — they signal professionalism.",
      "Get a deposit before starting significant work — typically 25% to 50% upfront. This protects you from completing work for a client who then refuses to pay. Define deliverables clearly so there is no ambiguity about when work is complete and payment is due. Maintain records of all communications and delivered work for at least a year after project completion.",
      "Scope creep — the gradual expansion of a project beyond its original agreed boundaries without additional compensation — is the most common profitability challenge for freelancers. A website project quoted for 5 pages becomes 8; a logo design expands to include social media assets; a consulting engagement extends week after week beyond the original timeline. Every freelance contract should include a scope change clause requiring written agreement and additional compensation for work outside the original scope. When a client requests additional work verbally, the professional response is to offer to send a change order for the additional scope. Establishing this practice from the start of each client relationship protects your time and ensures your effective hourly rate stays sustainable.",
    ],
    quiz: [
      { question: "What should freelance rates reflect?", options: ["Only how many hours the work will take", "Skill level, market rates, and the value delivered to the client", "The minimum wage in your state"], correctIndex: 1 },
      { question: "What does a contract protect against in a freelance relationship?", options: ["Bad reviews from clients", "Disputes about scope, payment, and deliverables — the most common freelance problems", "Having too many clients at once"], correctIndex: 1 },
      { question: "Why should you get a deposit before starting significant freelance work?", options: ["Deposits earn interest while you work", "It protects you from completing work for clients who then refuse to pay", "All professional freelancers are required to charge deposits"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-07",
    title: "Understanding 401(k) and Employer Match",
    ageGroup: "16-18",
    category: "Planning",
    summary: "A 401(k) with employer matching is one of the most powerful wealth-building tools available — and one of the most commonly underutilized.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "save",
    body: [
      "A 401(k) is a retirement savings plan offered through employers. Contributions are made pre-tax — they reduce your taxable income today — and grow tax-deferred until withdrawal in retirement. The contribution limit is $23,000 in 2024 for those under 50. Many employers match employee contributions up to a percentage of salary — this match is additional compensation.",
      "The employer match is effectively an immediate 50% to 100% return on your contribution, depending on the match formula. If your employer matches 100% of contributions up to 3% of salary and you earn $50,000, contributing $1,500 gets you $1,500 in matching funds — an immediate 100% return before any investment growth. Not capturing the full match is one of the most common financial mistakes working adults make.",
      "If offered both a traditional 401(k) (pre-tax) and a Roth 401(k) (after-tax), the choice depends on your current vs expected future tax rate. If you expect to be in a higher bracket in retirement, Roth contributions are often better. If your current bracket is higher than your expected retirement bracket, traditional pre-tax contributions save more.",
      "Vesting schedules determine when employer contributions to your 401(k) actually belong to you. Immediate vesting means employer contributions are yours from day one. Cliff vesting provides 0% ownership until you reach a specific tenure milestone — often 3 years — then 100% immediately. Graded vesting increases your ownership percentage annually over a period of typically 3 to 6 years. If you leave a job before the vesting cliff or before completing the graded schedule, you forfeit unvested employer contributions. When evaluating a job change, factoring in unvested 401(k) contributions as part of your compensation package can reveal whether the timing of a departure has a meaningful financial cost — and sometimes justifies waiting several months longer before leaving to capture the remaining vested amount.",
    ],
    quiz: [
      { question: "What does pre-tax 401(k) contribution mean?", options: ["You do not pay any taxes on the money, ever", "Contributions reduce your taxable income today — you pay taxes on withdrawals in retirement", "The government contributes alongside you pre-tax"], correctIndex: 1 },
      { question: "Why is the employer 401(k) match described as an 'immediate return' on your contribution?", options: ["The investment grows faster in a 401(k) than other accounts", "The employer's matching funds represent instant additional income on your contribution", "401(k) investments always beat the market"], correctIndex: 1 },
      { question: "What is the minimum you should contribute to a 401(k) with an employer match?", options: ["1% of salary to participate", "At least enough to capture the full employer match — less is turning down free compensation", "The maximum allowed by law"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-08",
    title: "How Career Path Affects Lifetime Earnings",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Career choices have a larger impact on lifetime financial outcomes than almost any other financial decision — understanding this empowers more intentional choices.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "The difference in lifetime earnings between career paths is dramatic. A career in a high-demand technical field with average starting pay of $70,000 growing to $120,000 over 20 years generates millions more in lifetime income than a path starting at $35,000 and plateauing at $55,000 — before considering investment returns on the additional savings enabled by higher income.",
      "This does not mean only high-paying careers are worth pursuing. Fulfillment, purpose, and quality of life matter enormously and are not captured in salary figures. But making career choices with clear awareness of their financial implications — rather than discovering them by accident — allows you to make genuinely informed decisions about education investment, lifestyle, and financial goals.",
      "Within any career path, choices about specialization, geographic location, employer size, and sector (private, public, nonprofit) all significantly affect compensation. A nurse practitioner in a high-cost city earns dramatically more than the same practitioner in a rural area. A software engineer at a tech company earns significantly more than the same engineer at a nonprofit. These variations are worth understanding before committing to a direction.",
      "Within the same broad field, specialization creates significant earnings divergence over time. A general software developer and a machine learning engineer start from similar educational backgrounds but diverge considerably in compensation within five years. A registered nurse and a nurse anesthetist have similar starting credentials but the nurse anesthetist earns three to four times as much. Identifying high-compensation specializations within your field of interest and understanding the additional training or certification required to reach them allows you to make deliberate investment decisions in your human capital. The return on investment for professional certifications and graduate degrees varies enormously by field, so comparing expected salary increase against the cost and time of additional education is a calculation worth making explicitly.",
    ],
    quiz: [
      { question: "Why do career path choices have such a large impact on lifetime financial outcomes?", options: ["Careers only affect income for the first few years", "The difference in earnings between paths compounds over a 40-year working life", "All careers eventually converge to similar lifetime earnings"], correctIndex: 1 },
      { question: "Besides salary, what other career factors significantly affect compensation?", options: ["Only your level of education", "Geographic location, specialization, employer size, and sector all affect pay significantly", "Your exact grade point average in school"], correctIndex: 1 },
      { question: "What is the most important reason to understand a career's financial implications before choosing it?", options: ["To guarantee you choose the highest-paying path", "To make genuinely informed decisions about education, lifestyle, and financial goals", "To avoid all careers with lower pay"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-09",
    title: "Investing in Your Skills and Education",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Skills and knowledge are assets that compound over a career — deliberately investing in them generates returns throughout your working life.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "star",
    body: [
      "Your skills are the primary asset that generates your income. Unlike financial assets, skills cannot be taken from you, lost to market volatility, or depleted by spending. A person with highly valuable skills in a growing field has durable earning power that financial assets alone cannot replicate. Investing in skill development is one of the highest-return activities available.",
      "High-value skill investments share common characteristics: they are in genuine demand (not just interesting), they build on each other over time (creating specialization), they are difficult enough to require real effort (creating barriers for less committed people), and they can be demonstrated through portfolio, certification, or track record.",
      "Not all education investments are equal. A degree or certification that costs $40,000 and enables $20,000 more in annual earnings pays back in two years. The same investment enabling only $2,000 more in annual earnings takes 20 years to break even — long after the knowledge may be outdated. Evaluate educational investments with the same rigor as financial ones: what is the return, and when?",
      "The most valuable skills to develop early in a career are typically those with broad applicability across industries rather than those specific to a single employer or technology platform. Data analysis, communication and writing, project management, and understanding financial statements are skills that transfer across virtually every professional context and compound in value as you take on larger responsibilities. Technical skills become more valuable when paired with business acumen — the ability to connect your work to business outcomes and communicate its value to non-specialists. Investing in both technical depth and communication breadth positions you for roles that neither pure specialists nor pure generalists can fill, which tends to be where the most interesting and well-compensated work lives.",
    ],
    quiz: [
      { question: "Why are skills considered a uniquely durable asset?", options: ["Skills always increase in value over time", "Skills cannot be taken away, lost to market changes, or depleted through use", "Skills are worth more than financial assets in all situations"], correctIndex: 1 },
      { question: "What characteristics make a skill investment high-value?", options: ["Being rare and extremely difficult to learn", "Being in demand, building on other skills, requiring real effort, and demonstrable", "Being taught only at elite universities"], correctIndex: 1 },
      { question: "How should you evaluate an educational investment financially?", options: ["Always invest in any education regardless of cost", "Calculate the return — how much additional income it enables relative to its cost and timeline", "Education investments should never be evaluated financially"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-car-1618-10",
    title: "When and How to Ask for a Raise",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Knowing when your compensation is below market and how to make a well-supported raise request is a skill that pays throughout your career.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "trending-up",
    body: [
      "Many employees are paid below market rate simply because they never ask for more. Salaries often grow faster through strategic requests than through annual reviews, particularly early in a career. The data consistently shows that employees who change jobs earn more over time than those who stay at the same employer — partly because external offers create the most compelling case for a raise.",
      "Preparation before asking for a raise: document your accomplishments with specific numbers (projects completed, revenue generated, problems solved, processes improved), research market rates for your role in your location, and identify the right timing (after a visible success, during a formal review, or after taking on new responsibilities — not during a stressful period for your employer).",
      "Frame the conversation around your contributions and market value, not personal financial needs. 'I have taken on X and delivered Y — based on my research, similar roles in this market pay $Z' is compelling. 'I need more money because my rent went up' is not. The employer's interest is retaining value; making the case around your value aligns with their interest.",
      "If a raise request is declined, the conversation should produce useful information regardless of the outcome. Ask specifically: what would I need to accomplish to merit a raise of this size, and over what timeframe? Getting the criteria in writing converts a rejection into a development roadmap with a financial incentive attached. If the criteria are vague, set a follow-up meeting to clarify them. If raises are structurally unavailable due to company financial constraints, this is important information for evaluating whether your career growth is possible within the organization. A confidential market check — salary surveys or conversations with peers in similar roles at other companies — gives you data on whether your current compensation is competitive, informing both negotiation and future career decisions.",
    ],
    quiz: [
      { question: "Why do employees who change jobs often earn more than those who stay at the same employer?", options: ["New employers are required to pay more by law", "External job offers create compelling market-rate evidence that drives higher compensation", "Staying at one employer penalizes you financially"], correctIndex: 1 },
      { question: "What documentation should you prepare before requesting a raise?", options: ["A list of personal expenses you need to cover", "Specific accomplishments with numbers — projects, revenue, improvements, and market rate research", "A comparison of your salary to your coworkers"], correctIndex: 1 },
      { question: "How should a raise request be framed to be most compelling to an employer?", options: ["Around personal financial needs like increased rent", "Around your contributions and market value — aligning with the employer's interest in retaining value", "Around how long you have worked at the company"], correctIndex: 1 },
    ],
  },

  // --- Long-term Planning (10) ---
  {
    id: "lib-ltp-1618-01",
    title: "What Is Net Worth and Why It Matters",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Net worth is the most accurate single measure of your financial health — tracking it over time shows whether your overall position is improving.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "bar-chart-2",
    body: [
      "Net worth is your total assets minus your total liabilities. Assets include cash, savings, investments, retirement accounts, and any property you own. Liabilities include all debts — student loans, car loans, credit card balances, and any other amounts owed. A positive net worth means your assets exceed your debts. A negative net worth (common for recent graduates with student loans) means debts exceed assets.",
      "Net worth is more useful than income as a measure of financial health because it captures the full picture — two people with the same income can have dramatically different net worths depending on how much they save, invest, and owe. A $60,000 salary with $80,000 in savings and no debt is a stronger financial position than $90,000 salary with $120,000 in debt.",
      "Calculate your net worth annually and track the trend. A consistently increasing net worth — even if slowly — indicates your financial position is improving. A decreasing net worth despite good income indicates debt is growing faster than assets, which requires attention. The trend matters more than the absolute number at any single point.",
      "Net worth tracking is most useful as a directional indicator over time rather than a precise measurement at any moment. Asset values fluctuate with markets and real estate cycles; liabilities change with payments and interest; even personal property valuation involves estimation. The meaningful signal is the trend: is your net worth growing from year to year? Is debt decreasing as a proportion of your assets? Are you building more in investment accounts than you are adding in liabilities? A young adult with a net worth of negative 5,000 due to student loans but a clear plan, growing income, and no consumer debt is in a structurally stronger position than one with a net worth of zero because they have neither assets nor debt. Context and trajectory matter more than the snapshot figure.",
    ],
    quiz: [
      { question: "How is net worth calculated?", options: ["Annual income minus annual expenses", "Total assets minus total liabilities", "Monthly savings multiplied by 12"], correctIndex: 1 },
      { question: "Why is net worth more useful than income as a financial health measure?", options: ["Income is too difficult to calculate accurately", "Net worth captures savings, investment, and debt — the full financial picture, not just earnings", "Income is only relevant for tax purposes"], correctIndex: 1 },
      { question: "What does a consistently increasing net worth indicate?", options: ["That your income is growing faster than expenses", "That your overall financial position is improving over time", "That you are spending too little"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-02",
    title: "Building a 10-Year Financial Plan",
    ageGroup: "16-18",
    category: "Planning",
    summary: "A 10-year financial plan connects your current decisions to your future goals — without it, short-term choices often conflict with long-term aspirations.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "compass",
    body: [
      "A 10-year financial plan does not predict the future — it creates a framework for decision-making that keeps your current choices aligned with where you want to be a decade from now. Without a long-term framework, financial decisions are often made reactively based on immediate circumstances rather than strategic alignment with future goals.",
      "A practical 10-year plan includes: target net worth at the 10-year mark, education and career milestones, major purchases planned (car, possibly a home), debt payoff timeline, savings and investment targets, and key life transitions anticipated (finishing school, starting a family, relocating). It does not need to be detailed — a one-page summary is sufficient.",
      "Review and update the plan annually. Life changes — careers shift, relationships evolve, priorities adjust — and the plan should adjust with them. The most valuable part of the plan is not the specific numbers but the discipline of thinking long-term: every significant financial decision is evaluated against whether it helps or hinders the 10-year trajectory.",
      "The most common failure mode in financial planning is excessive precision about an uncertain future. A 10-year financial plan that specifies exact salary numbers, exact investment returns, and exact dates for major milestones is likely to be wrong in its specifics and may be abandoned when reality deviates from projections. A more durable approach is planning in ranges and building in annual reassessment checkpoints. Set directional goals — eliminate student debt within 4 years, reach six months of emergency savings within 2 years, invest at least 15% of income by age 25 — and revisit the plan each January to adjust based on what actually happened. The plan value is in clarifying priorities and ensuring financial decisions are coherent with each other — not in predicting the future precisely.",
    ],
    quiz: [
      { question: "What is the primary purpose of a 10-year financial plan?", options: ["To predict your exact financial situation in 10 years", "To create a framework that aligns current decisions with long-term goals", "To guarantee you reach specific financial milestones"], correctIndex: 1 },
      { question: "What should a practical 10-year plan include?", options: ["A detailed daily budget for every year", "Net worth target, career milestones, major purchases, debt timeline, and savings targets", "Exact stock picks for the next decade"], correctIndex: 1 },
      { question: "How often should a 10-year financial plan be reviewed?", options: ["Only when a major life event occurs", "Annually — so it can adapt to life changes while maintaining long-term direction", "Once and never changed"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-03",
    title: "Emergency Funds for Adults",
    ageGroup: "16-18",
    category: "Planning",
    summary: "An adult emergency fund of three to six months of living expenses is the cornerstone of financial resilience.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "shield",
    body: [
      "An adult emergency fund serves the same purpose as the smaller starter fund — protection against unexpected expenses — but the target is significantly larger. Financial advisors typically recommend three to six months of living expenses for adults with stable employment, and six to twelve months for those with variable income or in less stable industries.",
      "Calculate your target by adding all monthly fixed obligations — rent, loan payments, insurance, utilities, and basic food and transportation — and multiplying by three to six. This is the amount that would allow you to maintain your essential obligations if income stopped entirely. Keeping this fund in a high-yield savings account ensures it grows while remaining accessible.",
      "Do not confuse your emergency fund with savings for goals. The emergency fund is sacrosanct — it is only touched for genuine emergencies, not for tempting opportunities or wants. When you use it (as you inevitably will at some point), rebuilding it immediately becomes the top financial priority until it is fully restored.",
      "Fully funding an emergency fund before investing aggressively is a principle sometimes debated, but the behavioral case for it is strong. Investors who lack emergency reserves are statistically more likely to liquidate investments during market downturns — selling at a loss to cover unexpected expenses — which is the single most damaging financial behavior for long-term wealth building. An emergency fund removes the pressure to sell investments at the worst time and allows you to hold positions through volatility with confidence. Once your emergency fund is complete, redirecting the savings that built it directly into investment accounts preserves the momentum of the saving habit while shifting it toward long-term wealth accumulation.",
    ],
    quiz: [
      { question: "What is the standard recommendation for an adult emergency fund?", options: ["One month of expenses", "Three to six months of living expenses, more for variable income", "One year of income"], correctIndex: 1 },
      { question: "How do you calculate your emergency fund target?", options: ["Your annual salary divided by two", "Monthly fixed obligations multiplied by three to six", "All discretionary spending for a year"], correctIndex: 1 },
      { question: "What should be your top financial priority after using your emergency fund?", options: ["Investing more aggressively to make up for lost time", "Rebuilding the emergency fund immediately before other goals", "Paying down any debt you have"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-04",
    title: "Roth IRA vs Traditional IRA",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Understanding the key differences between Roth and Traditional IRAs helps you choose the right tax treatment for your retirement savings.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "layers",
    body: [
      "A Traditional IRA allows pre-tax contributions — you deduct contributions from taxable income today, and withdrawals in retirement are taxed as ordinary income. A Roth IRA uses after-tax contributions — no deduction today, but all growth and qualified withdrawals in retirement are completely tax-free. The choice is fundamentally about whether you pay taxes now or later.",
      "For most young adults in lower tax brackets early in their careers, the Roth IRA is typically the better choice. You pay taxes now at a relatively low rate and all future growth is tax-free. As your career advances and your tax bracket rises, the Traditional IRA's immediate deduction becomes more valuable. Many financial planners recommend Roth contributions while in the 10% to 22% brackets.",
      "Both IRAs have the same annual contribution limit ($7,000 in 2024, only up to earned income). Roth IRAs also have income limits — very high earners cannot contribute directly. Contributions can be made to both a 401(k) and an IRA in the same year, allowing maximum use of tax-advantaged accounts. Starting contributions to either account as early as possible maximizes compound growth.",
      "For someone genuinely uncertain whether their future tax rate will be higher or lower, splitting contributions between a Roth and Traditional IRA provides tax diversification. In retirement, having money in both tax-free and taxable-upon-withdrawal accounts provides flexibility to manage your taxable income in any given year — drawing more from Traditional accounts in low-income years and more from Roth accounts in higher-income years. This flexibility can be valuable for managing Medicare premium surcharges, optimizing how Social Security benefits are taxed, and handling large one-time expenses in retirement. Most financial advisors recommend some degree of account type diversification for anyone with a 20-plus-year investment horizon.",
    ],
    quiz: [
      { question: "What is the key tax difference between a Roth IRA and a Traditional IRA?", options: ["Roth pays taxes now for tax-free growth later; Traditional deducts now and taxes withdrawals later", "Traditional is tax-free; Roth is always taxed", "Both are taxed the same way in every situation"], correctIndex: 0 },
      { question: "Why is the Roth IRA often recommended for young adults early in their careers?", options: ["Roth accounts have higher contribution limits for young people", "They are typically in lower tax brackets now, making tax-free future growth especially valuable", "Roth accounts can only be opened before age 25"], correctIndex: 1 },
      { question: "Can you contribute to both a 401(k) and an IRA in the same year?", options: ["No — you must choose one or the other", "Yes — they have separate contribution limits allowing maximum tax-advantaged savings", "Only if your employer approves both"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-05",
    title: "Renting vs Buying a Home: The Real Math",
    ageGroup: "16-18",
    category: "Planning",
    summary: "The rent vs buy decision is complex — neither is universally better, and the right choice depends on your timeline, finances, and market.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "home",
    body: [
      "The conventional wisdom that buying is always better than renting is not supported by the math in all situations. Buying makes financial sense when you plan to stay in one location for at least five to seven years, have a strong down payment (ideally 20% to avoid private mortgage insurance), have stable income, and are buying in a market where prices are reasonable relative to rents.",
      "Renting makes sense when you need flexibility, are in an early career stage where location may change, do not have a down payment saved, or are in a market where home prices are very high relative to rents. Renting is not 'throwing money away' — you receive housing in exchange, and the money not tied up in a down payment can grow in investments.",
      "The true cost of homeownership extends beyond the mortgage: property taxes (typically 1% to 3% of home value annually), maintenance (budget 1% of home value per year), homeowner's insurance, HOA fees if applicable, and transaction costs when buying and selling (3% to 6% in realtor fees at sale). These costs mean a home must appreciate meaningfully before the economics favor buying over renting.",
      "The psychological pull toward homeownership is strong partly because it is visible and tangible in a way that investment portfolio growth is not. A neighbor new home is obvious; their retirement account balance is private. But for young adults in careers that may involve geographic mobility, the transaction costs of buying and selling a home — typically 8% to 10% of the home value between purchase and sale costs — make homeownership financially disadvantageous unless held for at least 5 to 7 years. If there is meaningful probability of relocating within that window, renting and investing the difference provides both flexibility and comparable or superior wealth-building outcomes. The decision is financial, not moral — neither renting nor owning is universally superior, and the answer depends entirely on your specific numbers, timeline, and circumstances.",
    ],
    quiz: [
      { question: "What timeline generally makes buying a home financially advantageous over renting?", options: ["Six months or more", "At least five to seven years in one location", "Buying is always better after just one year"], correctIndex: 1 },
      { question: "Why is renting not simply 'throwing money away'?", options: ["Rent payments build equity over time", "You receive housing in exchange, and the down payment alternative can grow in investments", "Landlords refund rent after you move out"], correctIndex: 1 },
      { question: "What ongoing costs beyond mortgage payments should homeowners budget for?", options: ["Only utility bills and groceries", "Property taxes, maintenance, insurance, HOA fees, and eventual transaction costs", "Nothing — mortgage payments cover all costs"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-06",
    title: "Planning Financially for Major Life Events",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Weddings, children, relocations, and graduate school all carry major financial implications — planning for them years in advance prevents debt and stress.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "target",
    body: [
      "Major life events are predictable in category even when their exact timing is uncertain. Weddings average $29,000 in the US. Having a child adds roughly $15,000 to $20,000 in first-year costs. Relocating to a new city for a job typically costs $5,000 to $15,000 for moving expenses and getting established. Graduate school can cost $30,000 to $100,000+ depending on the program. None of these should come as financial surprises.",
      "Building dedicated savings funds for anticipated life events years before they occur is the strategy that prevents debt from becoming the default funding mechanism for life transitions. A couple saving $300 per month for four years before a wedding has $14,400 plus interest — enough to fund a meaningful celebration without starting married life in debt.",
      "The earlier you begin thinking about the financial implications of life stages you anticipate, the more options you have. Saving for five years gives you more than twice as much as saving for two years, with the additional benefit that you have time to adjust if plans change. Financial preparation for life events is one of the clearest expressions of intentional living.",
      "The financial aspects of major life events often go unplanned not because people are irresponsible but because the emotional and logistical planning crowds out financial preparation. Getting married is also a legal and financial merger — combining debts, credit histories, tax filing status, insurance policies, beneficiary designations, and estate documents. Having a specific financial conversation before or shortly after major transitions covers elements that reduce costly surprises later. Many couples discover significant financial compatibility issues only after marriage because the financial conversation was deferred. A structured pre-marriage financial discussion covering debt, spending habits, financial goals, and individual expectations takes two hours and can prevent years of conflict and misunderstanding.",
    ],
    quiz: [
      { question: "Why should major life events be planned for financially years in advance?", options: ["The exact timing can always be predicted", "Advanced savings prevent debt from becoming the default funding mechanism for life transitions", "Financial planning makes life events happen sooner"], correctIndex: 1 },
      { question: "What does a couple saving $300/month for four years have available for a wedding?", options: ["$3,600", "$14,400 plus interest growth", "$36,000"], correctIndex: 1 },
      { question: "What additional benefit comes from starting financial planning for life events earlier?", options: ["Interest rates are always higher when you plan earlier", "More time means more saved and more flexibility to adjust if plans change", "Early planners receive government matching contributions"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-07",
    title: "Estate Planning Basics for Young Adults",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Basic estate planning is relevant even for young adults — a few simple documents ensure your wishes are followed if something unexpected happens.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "book",
    body: [
      "Estate planning is not only for wealthy older adults. Young adults need a few basic documents: a will (specifying how your assets are distributed if you die), a healthcare proxy or medical power of attorney (designating someone to make medical decisions if you cannot), and a durable financial power of attorney (designating someone to manage your finances if you are incapacitated).",
      "Without a will, your assets are distributed according to state intestacy laws — which may not reflect your wishes. Without a healthcare proxy, medical decisions for an incapacitated person may fall to whoever is legally next of kin, which may not be who you would choose. These documents are inexpensive to create (many states offer free forms, and simple wills cost $100 to $300 with an attorney).",
      "Beneficiary designations on retirement accounts, bank accounts, and life insurance are even more important than a will — they supersede what a will says for those assets. Review and update them after every major life change: a new relationship, a marriage, a divorce, or the death of a previously named beneficiary.",
      "Digital assets are an increasingly important and frequently overlooked component of estate planning. Cryptocurrency holdings, digital artwork, domain names, online business accounts, and subscription services all require specific planning to ensure access is transferred or accounts are closed at death. Many platforms have no mechanism for beneficiary designation, and families regularly lose access to significant digital assets simply because passwords were not documented and accounts were not included in estate planning. A password manager document stored securely — with instructions on its location given to a trusted person — alongside your will ensures these assets are accessible. Reviewing and updating your digital asset inventory annually as your online presence and holdings evolve is a modern estate planning necessity.",
    ],
    quiz: [
      { question: "What is a healthcare proxy?", options: ["A form of health insurance", "A document designating someone to make medical decisions if you cannot", "A doctor recommended by your insurer"], correctIndex: 1 },
      { question: "What happens to your assets if you die without a will?", options: ["They go to the government", "They are distributed according to state intestacy laws, which may not reflect your wishes", "They go to your nearest college or university"], correctIndex: 1 },
      { question: "What supersedes a will for retirement accounts and life insurance?", options: ["The terms of the account agreement", "Beneficiary designations — they override what the will says for those assets", "The most recent tax return"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-08",
    title: "Charitable Giving as Part of Your Budget",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Intentional charitable giving — even in small amounts — is a financial habit that creates both social impact and personal fulfillment.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "heart",
    body: [
      "Charitable giving is part of a complete financial life, not just something for wealthy people to consider. Even giving 1% to 3% of your income to causes you believe in creates meaningful impact when done consistently over decades. Establishing the giving habit early — before income is high — makes it easier to maintain proportionally as income grows.",
      "Charitable contributions to qualified nonprofit organizations are tax-deductible for those who itemize deductions on federal taxes. For most young adults taking the standard deduction, this tax benefit does not apply — but the case for giving is not primarily tax-driven. The evidence that giving increases wellbeing and life satisfaction is robust and consistent across cultures.",
      "Research organizations before giving to ensure effectiveness. Charity evaluators like GiveWell and Charity Navigator assess nonprofits on financial health, transparency, and impact per dollar. Giving to well-run organizations in areas where your contribution addresses genuine need is more impactful than giving to the most marketed causes.",
      "Tax efficiency in charitable giving becomes relevant as your income grows. Donating appreciated stock rather than cash avoids capital gains tax on the appreciation while still providing a full fair market value deduction — a strategy that delivers more value to both you and the charity than a cash donation of the same after-tax cost. Donor-advised funds allow you to make a large charitable contribution in a high-income year, taking the full deduction when it is most valuable, then distribute the funds to specific charities over multiple subsequent years. These strategies are primarily useful for higher-income individuals or those experiencing a high-income year, but understanding them in advance allows you to act quickly when the opportunity arises rather than discovering them after the tax year closes.",
    ],
    quiz: [
      { question: "Why is establishing a giving habit early in your career recommended?", options: ["Early giving earns larger tax deductions", "It is easier to maintain proportionally as income grows than to start giving large amounts later", "Charities only accept donations from young people"], correctIndex: 1 },
      { question: "What does research consistently show about charitable giving and personal wellbeing?", options: ["Giving reduces financial security", "Giving increases wellbeing and life satisfaction", "The effect on wellbeing is neutral"], correctIndex: 1 },
      { question: "What do charity evaluators like GiveWell assess?", options: ["The popularity of the charity's marketing", "Financial health, transparency, and impact per dollar donated", "The number of celebrity endorsements"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-09",
    title: "What Financial Independence Really Means",
    ageGroup: "16-18",
    category: "Planning",
    summary: "Financial independence means having enough wealth to cover your living expenses without being required to work — understanding it clarifies the purpose of wealth building.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "star",
    body: [
      "Financial independence (FI) means your investment portfolio generates enough passive income to cover your living expenses — making paid work optional rather than mandatory. It is not synonymous with being extremely wealthy; it is about having enough, defined by your own expenses. Someone with modest lifestyle expenses can reach FI at a much lower portfolio value than someone with expensive habits.",
      "The most common FI calculation is the '4% rule': if your annual expenses are $40,000, you need a portfolio of $1,000,000 ($40,000 ÷ 0.04). This rule is based on research showing that a diversified portfolio can sustain 4% annual withdrawals for 30+ years. Reaching this number is achievable over a working lifetime for consistent savers who invest regularly.",
      "Financial independence does not require early retirement — many financially independent people continue working because they find their work meaningful, not because they have to. FI provides optionality: the freedom to work on projects you care about, relocate freely, take career risks, or step back when needed. The goal is freedom of choice, not simply the absence of work.",
      "The path to financial independence is highly sensitive to savings rate rather than income level alone. A person saving 10% of their income needs approximately 40 years to reach financial independence; a person saving 25% needs about 30 years; at 50%, roughly 17 years. This calculation is income-independent — it applies proportionally regardless of whether you earn 0,000 or 40,000. High earners who spend proportionally to their income do not reach financial independence faster than moderate earners who save aggressively. Understanding this frees you from waiting for income to reach a specific level before pursuing financial independence and directs attention to the more controllable variable: what percentage of each dollar earned is invested versus spent.",
    ],
    quiz: [
      { question: "What does financial independence mean?", options: ["Having more money than anyone you know", "Having enough wealth to cover living expenses from passive income without required employment", "Never spending any money on discretionary items"], correctIndex: 1 },
      { question: "Using the 4% rule, how large a portfolio do you need to support $50,000 in annual expenses?", options: ["$500,000", "$1,250,000", "$2,000,000"], correctIndex: 1 },
      { question: "What does financial independence primarily provide?", options: ["Guaranteed happiness and a carefree life", "Freedom of choice — the ability to work on what matters without financial compulsion", "Exemption from all taxes"], correctIndex: 1 },
    ],
  },
  {
    id: "lib-ltp-1618-10",
    title: "Writing Your Personal Financial Plan",
    ageGroup: "16-18",
    category: "Planning",
    summary: "A personal financial plan consolidates your goals, strategies, and timelines into one living document that guides every major financial decision.",
    durationMin: 5,
    rewardCents: 125,
    iconName: "check-circle",
    body: [
      "A personal financial plan is a written document summarizing where you are financially today, where you want to be, and the specific strategies you will use to get there. It does not need to be elaborate — a clear, honest one-page summary is more valuable than a complex document you never revisit. The act of writing it forces clarity that mental planning rarely achieves.",
      "Core components of a personal financial plan: current net worth, monthly income and expenses, savings rate and targets, debt payoff plan and timeline, investment strategy and account types, major goal timelines (emergency fund, major purchases, retirement), insurance coverage review, and an annual review schedule.",
      "Share your plan with one person you trust — a mentor, a financially savvy family member, or a fee-only financial advisor. Outside perspective catches blind spots, challenges assumptions, and adds accountability. The plan should be reviewed and updated annually, or whenever a major life event changes your circumstances. A financial plan is a living document, not a one-time artifact.",
      "The most effective personal financial plans are specific, honest, and regularly reviewed — not aspirational documents that sit in a drawer. Specificity means dollar amounts and dates, not general intentions: save 00 per month, not save more. Honesty means including current debt, spending habits you would prefer not to acknowledge, and a risk tolerance that reflects how you actually respond to financial stress — not how you think you should respond. Regular review means a calendar appointment, not a vague commitment to revisit periodically. The plan serves as both a decision-making framework and an accountability structure. A financial plan you follow imperfectly is infinitely more valuable than a perfect plan that remains entirely theoretical.",
    ],
    quiz: [
      { question: "What is the most important quality of a personal financial plan?", options: ["Being as detailed and complex as possible", "Being honest, clear, and regularly revisited — even if simple", "Being created by a professional financial advisor"], correctIndex: 1 },
      { question: "What does writing a financial plan force that mental planning rarely achieves?", options: ["Higher investment returns", "Clarity about your actual financial position and goals", "Lower tax obligations"], correctIndex: 1 },
      { question: "How often should a personal financial plan be reviewed?", options: ["Only when starting a new job", "Annually and after major life changes", "Every five years regardless of circumstances"], correctIndex: 1 },
    ],
  },
];
