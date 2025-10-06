# Take introduction about Next.js, what is it, why should we use it. How it is different from react, hwat are functionalities it provides. etc....


> Adding project with typescript gives you a plus edge


# official documentation
- Every newly created things first come here
link: 

> Tutor will teach but you have to learn by yourself more because, ***Anyone can not teach you everything***.

# create your first next.js app

```bash
npx create-next-app@latest
```
for everything hit "Yes"
except for the last one that is, 'Would you like to customize the imports alias'

run the program using

```bash
npm run dev
```

> It the website is render in dark theme and you want light. Open a new tab and change the browser theme. 
- if you've disabled. `Next.js` dev tools then run the "npm run dev" command again

as soon as you run the code `.next` folder is created. it is cached folder. Whenever there is some issue regrading the UI then you should remove that folder and everything will be fine. 

- all the code are inside src/app
- public folder have all those that you want to show to the user. such as images. 



**File based routing**

app > performance ----> http://localhost:3000/performance
app > realiability ---> http://localhost:3000/reliability
app > realiability > stats ---> http://localhost:3000/reliability/stats

Each folder have `page.js` or `page.tsx` file. that will display when to hit the route. 
if page.js/page.tsx is not present inside the folder then next.js will give **404 | page not found error**

> since next.js is framework so file name are strict. if file name change then, entire project get messed up. 
>> foldername is case sensitive. same case you should write the route name. (mostly use lowercase)

The rule is your foler(Eg. performance) should be placed inside the app/ folder to take that component in routing. 

You see how simple it is. In react we need to install external package `react-router-dom` and need to write too much boiler plate code after that it may work, otherwise give error. 
- if the folder(Eg. login/) is not inside the app folder then Even you have page.js/page.tsx file inside the folder it will not work as route. 


**understand how things work**<br>
created a component performance/page.tsx but did not import it anywhere then how does it work ?

Till now we have 3 page.tsx file in our project's root folder(i.e. 1_routing_app)
1. app/performance/page.tsx
2. app/reliability/page.tsx
3. ./page.tsx


> Keep in mind it is singuler "page", not plural 'pages'. writting pages will give you error


Think of like layout is box. Each `page.tsx` passed to **layout** and layout will sended to the Web browser.
see the `./layout.tsx` file.

It returns, {childern} (ignore code above it for now, we understand it later)

all the pages.tsx are passed as children to the layout.tsx  and then displayed on the browser. 

> Recap: In React, `children` refers to a special prop that allows components to accept and render content passed between their opening and closing tags. It's a fundamental concept for building reusable and flexible components.

layout is the first thing that renders on the page. 

it works like, when you hit the /performance route the /performace/page.tsx is rendered by the layout.tsx on the web browser. 

The `./page.tsx` is home route `http://localhost:3000/`

---


**app/globals.css** It is global css file. Their the basic css is written. 
You can remove the style. but make sure you don't remove the tailwind directives. 

---

> We create a basic site where we have header and other things 

- modify the `./page.tsx`
    - first write the returned JSX and then write the css(tailwind classes) for that.


Too show the navbar on each page. 
- instead of copy and paste code. we create a component and import, use it. 
- React is all about reuseability of the code. Strictly follows principle, Do not repeat yourself.
- Reason behind creating Compoent based structure is reuseability, less code, do more, easy to understand.  


---


We write the client side inside `app/` folder
- By only seeming the closed(collapsed) folder we can not say it has `page.tsx` or not

For now if write a URL: localhost:3000/components 
then we get 404 | page not found error message. Because the page.tsx is not exist inside it. 

Whatever external folder we create such as `components/` 
that kind of folder we don't want to put in routing URL. so we do not keep it insdie the app/ folder. Inside app we create only those folder that we want to take in URL. 

that's why we put the compoents folder outside `app/` folder. we put it inside the `src/` folder

---


Layout is constat on the web browser.
- as we hit different routes `/`,`/perfromance`, etc.. The content inside the layout compoent updates
- each component send to Browser is passed throgh layout.tsx component 

Navbar is something that we want on all the pages. So instead of using it in each `page.tsx` use it only once in layout.tsx


Now, Navbar stay constant on that page. means it will not change. and when hit different routes different  children compoent is rendered. 


Recap: what we learned
- File based routing
- page.tsx
- layout.tsx
- basic folder structuring
- routing: client side routes


---



**Link component** used to navigate between compoents
same as React's react-router-dom's Link component and The anchor tag `<a>` of html


**Diplay image in Next application**
For that we create a hero component


and before adding image we set a path. in tsconfig.json
after made this changes make sure you restart the server so that changes can reflect

add an external image to public/ directiory. Eg. gym-man-image.png

In case of React, Webpack or Vite allows us to import CSS or images using import statements, but in Next.js there’s nothing like that. 
- Till Next.js version 12 it used webpack
- After version 13+ it uses a custom **bundler** or we say **compiler** `Turbopack` 

that allows to import images, css files with the javascript import statement.

Turbopack is created by same creator of webpack. It is written in rust. That makes it more faster than vite.

What happen internally when you import image. It will convert the **import** to the **URL reference**. Think of like save a string(path to the image) in JS variable and give it to the src attribute of the `<img>`. may be internally target the element and use JS property `Eg. img.src = path_to_image_variable`

> Note: it's convension of React to create a component name in "PascalCase". that we follow in Nex.js also. 
whereas next.js will not give error if component name is in Lowercase. but good to follow standards, Code looks more readable. 