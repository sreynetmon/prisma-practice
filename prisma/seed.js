import { default as prisma } from "../lib/prisma";

const userData = [
    {
        name : "Sreynet",
        email: "net@gmail.com"
    },
    {
        name : "Shumi",
        email: "mi@gmail.com"
    },
    {
        name : "shuni",
        email: "ni@gmail.com"
    },
    {
        name : "asdfgh",
        email: "naai@gmail.com"
    },
];

async function addUser() {
    for(const u of userData){
        await prisma.user.create({data: u});
    }
}
addUser()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });