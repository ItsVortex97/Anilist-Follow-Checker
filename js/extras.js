// emotional support because we all need it sometimes

const sillyButton = document.getElementById("sillyButton");

const sillyMessage = document.getElementById("sillyMessage");

const sillyMessages = [

    // about yourself <3

    "you are allowed to take up space. don't apologize for existing.",
    "you don't have to be useful every second of the day.",
    "you are worth more than what you can accomplish.",
    "you don't need to be perfect to be appreciated.",
    "you are not a disappointment just because you made a mistake.",
    "you deserve kindness, including from yourself.",
    "being different doesn't mean there's something wrong with you.",
    "you don't have to earn the right to rest.",
    "you are allowed to have bad days without feeling guilty about them.",
    "your worth isn't decided by how many people like you.",
    "you don't need to be interesting to deserve someone's attention.",
    "you are not too much. the right people will appreciate you.",
    "you deserve to be proud of yourself. even for the little things.",
    "you don't need to apologize for having feelings.",
    "being yourself is enough. really.",

    // life is weird and we're all figuring it out

    "you don't need to have your entire life figured out right now.",
    "slow progress is still progress. seriously.",
    "it's okay if today wasn't productive. you're a person, not a machine.",
    "starting again doesn't mean you failed.",
    "you can change your mind. you can change direction. it's okay.",
    "one bad day doesn't erase all the good things you've done.",
    "you don't have to do everything today.",
    "small steps count too. even really, really small ones.",
    "you are allowed to learn things at your own pace.",
    "it's okay to not know what you're doing. most people are figuring it out too.",
    "you aren't running out of time.",
    "you don't have to follow the same path as everyone else.",
    "not everything needs to have a purpose. sometimes things are just fun.",
    "you are allowed to start something and not be immediately good at it.",
    "it's never embarrassing to try something new.",

    // people and relationships and stuff

    "you don't have to make everyone like you.",
    "someone else's opinion of you isn't the ultimate truth.",
    "you deserve friendships where you don't have to constantly prove yourself.",
    "don't make yourself smaller just to make someone else comfortable.",
    "you are allowed to set boundaries, even with people you care about.",
    "being ignored doesn't make you unimportant.",
    "you don't need to chase people who consistently make you feel unwanted.",
    "the right people won't require you to pretend to be someone else.",
    "you can care about someone and still choose what's best for yourself.",
    "not everyone has to understand you. that's okay.",
    "you deserve friendships that feel safe and comfortable.",
    "don't confuse being needed with being appreciated.",
    "you don't owe everyone an explanation.",
    "it's okay to outgrow people, places and situations.",
    "you can miss someone and still know that moving on was right.",

    // PLEASE TAKE CARE OF YOURSELF

    "drink some water. seriously. go get some.",
    "eat something if you haven't. you deserve to be taken care of.",
    "take a break. the unfinished tasks will still be there later.",
    "stretch a little. you've probably been sitting for hours.",
    "go outside for a bit if you can. a change of scenery can help.",
    "you don't have to answer every message immediately.",
    "it's okay to put your phone down.",
    "you deserve sleep. please stop negotiating with yourself about it.",
    "relax your shoulders. yes, right now.",
    "take a deep breath. unclench your jaw.",
    "you can take a day off without feeling guilty.",
    "open a window. let some fresh air in.",
    "go wash your face. tiny reset.",
    "remember to take your medication if you have prescribed medication.",
    "you are allowed to make life easier for yourself.",

    // for the difficult days

    "you don't have to pretend you're okay all the time.",
    "asking for help isn't a weakness.",
    "you don't need to explain every feeling you have.",
    "it's okay to step away from something that's overwhelming you.",
    "you are allowed to start over as many times as you need.",
    "things can be difficult without being hopeless.",
    "you don't have to compare your behind-the-scenes to someone else's highlights.",
    "you deserve the same patience you give to other people.",
    "you can be proud of yourself for trying, even when things didn't work out.",
    "please remember that you matter.",
    "it's okay to cry. you don't have to bottle everything up.",
    "you don't have to solve every problem immediately.",
    "one thing at a time. seriously. ONE.",
    "you are not a burden for needing support.",
    "you don't have to be strong every single day.",
    "rest is not giving up.",
    "you can ask someone to sit with you while you figure things out.",
    "you are allowed to have complicated feelings.",
    "this moment does not define your entire life.",
    "give yourself some credit. you've made it through a lot.",

    // a little adhd-friendly section because SAME BRAIN ENERGY

    "you don't have to finish everything today.",
    "write that thing down before your brain deletes it.",
    "it's okay to use reminders. that's literally what they're for.",
    "doing something differently doesn't mean you're doing it wrong.",
    "you don't need to wait for motivation to do one tiny thing.",
    "five minutes of progress is still progress.",
    "your brain is not a productivity machine.",
    "forgot something? happens. you're human.",
    "you are not lazy just because something takes you longer.",
    "break big tasks into ridiculously small pieces. tiny pieces. microscopic even.",
    "you don't have to clean the entire room. maybe just one little corner.",
    "it's okay to need routines, lists, alarms and reminders.",
    "you don't have to do things the conventional way.",
    "your brain deserves patience too.",

    // random life advice that nobody asked for

    "say yes to things that make you genuinely happy.",
    "take pictures of ordinary days. you'll appreciate them later.",
    "don't postpone every nice thing until everything is perfect.",
    "listen to that song again. nobody is stopping you.",
    "it's okay to have silly little interests.",
    "buy yourself flowers. or a snack. whatever works.",
    "you don't need a special occasion to celebrate yourself.",
    "keep doing things that make you feel alive.",
    "don't let embarrassment stop you from enjoying something.",
    "your hobbies don't need to become side hustles.",
    "please watch that anime you've been putting off.",
    "save the silly pictures. trust me.",
    "it's okay to be excited about little things.",
    "make memories, not just to-do lists.",

    // FINAL REMINDERS. VERY IMPORTANT.

    "you are not falling behind. life isn't a race.",
    "you don't need permission to enjoy things.",
    "you are allowed to be a beginner.",
    "you don't have to turn every mistake into a life lesson.",
    "you deserve good things without having to justify them.",
    "be a little nicer to yourself today. please.",
    "you've got time. take a breath.",
    "hey. i'm glad you're here. take care of yourself <3",
    "you deserve a life that feels like your own.",
    "there is so much more to you than what you do for other people.",
    "you are allowed to be happy without feeling guilty.",
    "don't forget to celebrate the tiny victories.",
    "you don't have to prove that you're struggling for your feelings to matter.",
    "keep the things that make you happy close.",
    "you matter. even on the days when you forget that."
];

sillyButton.addEventListener("click", () => {

    const randomMessage = sillyMessages[
        Math.floor(Math.random() * sillyMessages.length)

    ];
    sillyMessage.textContent = randomMessage;
    sillyMessage.hidden = false;
});


// genuinely useless. my greatest creation.

const uselessButton = document.getElementById("uselessButton");
const uselessMessage = document.getElementById("uselessMessage");

const uselessMessages = [

    "you were warned.",
    "why did you click it.",
    "i literally said DO NOT CLICK.",
    "congratulations. nothing happened.",
    "this button has no purpose.",
    "you have too much free time.",
    "please leave the button alone.",
    "the button is starting to feel uncomfortable.",
    "i am contacting management.",
    "what did you expect to happen.",
    "this is getting embarrassing.",
    "the council has been informed.",
    "you know what. fine. click it again.",
    "i give up.",
    "the button has resigned.",
    "are we having fun yet?",
    "you are not helping.",
    "somewhere a developer is disappointed.",
    "this is between you and god now.",
    "STOP. PLEASE.",
    "i have no more messages for you. actually i do.",
    "you clicked this instead of doing something productive.",
    "the button requests a vacation.",
    "404: purpose not found.",
    "the hamster has filed a complaint about you.",
    "you have officially lost button privileges. (you haven't)",
    "this website was a mistake.",
    "i hope you're proud of yourself.",
    "okay last one. probably.",
    "thank you for your continued commitment to absolutely nothing.",

// the button is getting increasingly concerned

    "oh. you're back.",
    "we meet again. unfortunately.",
    "i thought we had an understanding.",
    "this is not a healthy relationship.",
    "you click. i judge. that's how this works.",
    "you have been here before. why.",
    "i'm beginning to recognize you.",
    "we need to talk about your decisions.",
    "the button would like some personal space.",
    "i'm not mad. just disappointed.",
    "you could literally be doing anything else.",
    "this is your legacy now.",
    "the button has seen things.",
    "you are testing my patience and i am a button.",
    "i have contacted the other buttons. they agree you're weird.",
    "we've discussed this. we haven't? well now we have.",
    "please consider getting a hobby.",
    "your dedication to nonsense is impressive.",
    "i wish i could uninstall myself.",
    "the developer did not get paid enough for this.",

// hamster-related complaints

    "the hamster refuses to participate in this nonsense.",
    "the hamster has left the building.",
    "the hamster is watching you. from a distance.",
    "the hamster has requested legal representation.",
    "the hamster is no longer accepting new assignments.",
    "the hamster said no. i respect that.",
    "the hamster has started a support group for buttons.",
    "the hamster is currently updating its resume.",
    "the hamster would like to know why you are like this.",
    "the hamster has officially blocked you.",

// completely unnecessary announcements

    "BREAKING NEWS: local person clicks useless button again.",
    "the council has scheduled an emergency meeting.",
    "breaking: absolutely nothing has happened.",
    "this just in: button still useless.",
    "scientists remain confused.",
    "a moment of silence for your free time.",
    "the investigation has uncovered no new information.",
    "the results are inconclusive. as usual.",
    "we interrupt this button to bring you nothing.",
    "this message was approved by nobody.",
    "the department of useless things appreciates your contribution.",
    "your click has been forwarded to the appropriate department.",
    "please allow 3-5 business years for a response.",
    "your request has been denied by a committee of cats.",
    "the system has detected an unusual amount of button clicking.",

// philosophical questions nobody asked

    "but what IS a button, really?",
    "does the button click you back?",
    "if nothing happens, did anything happen?",
    "are we the buttons? think about it.",
    "perhaps the real button was the friends we made along the way.",
    "what if this button has feelings?",
    "have you ever considered not clicking?",
    "everything happens for a reason. this does not.",
    "somewhere in the universe, another button is also suffering.",
    "the meaning of life remains unknown. this button remains useless.",

// the button is losing it

    "STOP COMING BACK.",
    "I AM LITERALLY DECORATIVE.",
    "WHY ARE YOU STILL HERE.",
    "I HAVE NOTHING LEFT TO GIVE.",
    "THIS IS GETTING OUT OF HAND.",
    "I'M BEGGING YOU TO FIND SOMETHING ELSE TO DO.",
    "PLEASE. I HAVE A FAMILY.",
    "NO MORE. I REFUSE.",
    "I'M JUST A SMALL PIECE OF CODE.",
    "YOU'VE WON. HAPPY NOW?",
    "I QUIT. GOODBYE.",
    "actually nevermind. you can click again.",

// final thoughts

    "congratulations on accomplishing absolutely nothing.",
    "i hope this was worth it.",
    "your dedication will be studied by future generations.",
    "i'm adding this to your permanent record.",
    "you are now legally married to this button. (not legally.)",
    "go look at your followers or something.",
    "this button has become your entire personality.",
    "you clicked me. now what?",
    "i have run out of ways to tell you to stop.",
    "thank you for supporting small useless businesses.",
    "may your pillow be cold on both sides.",
    "have a wonderful day. please stop clicking me.",
    "okay but seriously. drink some water.",
    "i forgive you. this time.",
    "see you in approximately 4 seconds."

];

let uselessClicks = 0;

let lastUselessIndex = -1;

uselessButton.addEventListener("click", () => {

    uselessClicks++;

    let randomIndex;

    do {

        randomIndex = Math.floor(Math.random() * uselessMessages.length);

    } while (randomIndex === lastUselessIndex);

    lastUselessIndex = randomIndex;

    uselessMessage.textContent = uselessMessages[randomIndex];

    uselessMessage.hidden = false;


// the button is slowly losing its patience

    if (uselessClicks === 1) {
        uselessButton.textContent = "you were warned.";

    } else if (uselessClicks === 3) {
        uselessButton.textContent = "I SAID DO NOT CLICK";

    } else if (uselessClicks === 6) {
        uselessButton.textContent = "PLEASE STOP";

    } else if (uselessClicks === 10) {
        uselessButton.textContent = "WHY ARE YOU LIKE THIS";

    } else if (uselessClicks >= 15) {
        uselessButton.textContent = "the button has given up.";
    }

});
