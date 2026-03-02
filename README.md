### To start the project:
1) Install packages
```bash
npm install
```
2) Start the project
```bash
npm run dev
```
It`s all, great job :)


### My prompt to Claude Opus 4.6:
Hello!
We need to create a Todo List SPA, where the main stack will be React + TypeScript and LocalStorage. So, the first task will be to create the project structure, for example, files: src/assets/(images/fonts)components/hooks/(if necessary for hooks), It is also important that we create a separate folder for each component and its styles in the components folder. For example, the NewTodo component will be located in the components folder and will contain NewTodo.tsx and NewTodo.scss. Next, we move on to implementing our task. First, we will create the basis for each todo list, namely: 
- add / edit / delete
- completed
- filters
- search
- saving state between reloads

It is also important not to forget about loading and errors. You can also create separate components. For errors, please use the gif that is already in the project (but don't forget to move it to assets).
Add / toggle done / delete / clear done must be done using LocalStorage.
Now let's add some interesting features 😁
1) The ability to add a deadline (you can use material ui), this will be optional, maybe just a calendar icon that you can click on and select the day, month, year, and time to complete this task
2) If the deadline has passed and the task is still not completed, a reminder should be sent (it can be in the form of a gentle notification), the task should be highlighted, and, if possible, a voice reminder can be added.
3) For each completed task, a small message will pop up with a prediction for the person for today. Importantly, this prediction should only appear once a day, i.e., if several tasks have been completed, the message will only be displayed for the first one. Here are some options for where to get predictions:
https://filizhankakavu.com/peredbachennya-dlya-pechyva-teksty-pobazhan-na-vsi-vypadky-zhyttya/
https://uanow.media/pobut/korotki-peredbachennya-na-shhoden-ukrayinskoyu-movoyu/
4) Task importance. We will add the ability to rate each task on a scale of 1-5 (optional for the user). We will give the same number of stars according to the task rating. Let it be displayed in the upper right corner. For every 30 stars, we will congratulate the user (for example, with a small animation and a congratulatory message). We can also create levels and increase them according to the number of stars. For example, the first level is a turtle, the second is a frog, the third is a bird, then a cat, a panda, a dragon, a legend, anything you want. Under the stars, you can write how many stars are left until the next level.

As for the style of our todo list, let's use light colors. I like the combination of these:

#051F45

#F2C4CD

Accent font: Alegreya, regular: Muli. You can also highlight inputs and other elements with the colors I mentioned. 
I hope everything works out, good luck💕
