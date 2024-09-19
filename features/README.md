## 🧐 About

This is a project that I develop in order to solve the problem sent before by Cermati team.

### Prerequisites

In order to be able to develop this project, I first installed tools that I need to do the works
1. Node.js
2. npm

Steps :
1. install node.js
2. npm init -y
3. npx wdio config
4. npm install --save-dev @wdio/cli @wdio/sync
5. npm install --save-dev @wdio/cucumber-framework cucumber

## 🔧 Running the tests

You can directly run "npx wdio run wdio.conf.js"

### Break down into end to end tests

1. I first create the .feature file for BDD Framework, i prefer to separate the 2 problems into each feature file
2. I develop page objects by inspect element from chrome to get the element that i need to interact. I personally don't like to use xpath because it tends to change on continuous development especially when the structure of the web altered. In this project I maximize the use of id, class, aria, etc. But I always prioritize elements that are more stable (ex : I always use accessibility id when developing android/ios mobile apps by requesting specific acc id to the related devs)
3. I develop the steps that need to be excuted in the process, I tried to minimize redundant steps by re-using steps that were similar on 1st and 2nd scenario

### And coding style tests

1. In this project I use Javascript as the programming languange, Webdriver.io along with BDD as the framework
2. I also use eslint to help me make a cleaner code, but I don't specify the config so i just use the default eslint

## ✍️ Authors 

- Name : Immanuel Farhan
- LinkedIn : https://www.linkedin.com/in/immanuel-farhan-34088a193/

## Extra Notes

1. Sorry because honestly I forgot to create the local git since the beginning, so I just start commit when the project was almost finished