//creating a random joke generator

const characters = [
  "A confused toaster",
  "An invisible penguin",
  "A dramatic banana",
  "A sleepy wizard",
  "A nervous sock",
  "A polite cactus",
  "A detective sandwich",
  "A moonwalking spoon",
  "A grumpy calculator",
  "A tiny dragon with allergies",
  "A philosophical potato",
  "A disco-loving octopus",
  "A suspicious pancake",
  "A pirate hamster",
  "A trumpet-playing cucumber"
];

const actions = [
  "started a podcast",
  "challenged the moon to a dance battle",
  "ordered soup with a ladder",
  "hid inside a dictionary",
  "tried to high-five a cloud",
  "filed a complaint against gravity",
  "invented waterproof homework",
  "sneezed glitter onto the mayor",
  "opened a museum for lost buttons",
  "taught a sandwich how to whistle",
  "ran for president of the refrigerator",
  "sold invisible hats downtown",
  "built a trampoline for ants",
  "translated dreams into spaghetti",
  "argued with a traffic cone"
];

const places = [
  "inside a vending machine",
  "at the annual spaghetti parade",
  "on top of a very suspicious couch",
  "in a bathtub full of glitter",
  "under a table that tells secrets",
  "inside a library for ghosts",
  "next to a volcano made of pudding",
  "at the bottom of a cereal box",
  "in the royal kingdom of mismatched socks",
  "behind a curtain of noodles",
  "on a skateboard in outer space",
  "inside an elevator that only goes sideways",
  "at a tea party for confused robots",
  "beneath a mountain of rubber ducks",
  "in a grocery store for imaginary fruit"
];

const reasons = [
  "because Tuesday smelled purple",
  "because the floor had opinions",
  "because gravity forgot its password",
  "because someone whispered the word 'pickle'",
  "because the universe needed a snack",
  "because the calendar sneezed",
  "because nobody trusted the soup",
  "because the clouds were taking attendance",
  "because the doorknob demanded respect",
  "because socks were plotting a musical",
  "because breakfast became emotionally unavailable",
  "because the moon lost its receipt",
  "because the ceiling wanted a promotion",
  "because the alphabet got rearranged",
  "because the toaster knew too much"
];

function getRandomItem(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

function generateJoke() {
  const character = getRandomItem(characters);
  const action = getRandomItem(actions);
  const place = getRandomItem(places);
  const reason = getRandomItem(reasons);

  return `${character} ${action} ${place} ${reason}.`;
}

console.log('Today\'s joke: ' + generateJoke());