# Never Enough
MA1805- Coding for the Arts Final Project

## Project Links
-Github repository: https://github.com/Dyl-k7/never-enough

-Live project: https://dyl-k7.github.io/never-enough/

## Project Description

Never Enough is an interactive, browser-based game made with p5.js. It is anadaptation of the game Snake which explores social media addiction, digital validation and the constant desire for more.

Rather than collecting food like in the original game, players collect likes, followers and notifications. As the player collects more rewards the snake grows, the game speeds up and the addiction level increases. I also added obstacles representing real life responsibilities that  gradually appear, making the game difficult as the game goes on.

My aim is to encourage players to reflect on their relationship with social media and show how addiction to interactions can intefere with their everday lives.


## Functionality and Design Choices
The player controls the snake using either the arrow keys or WASD. Likes are worth 10 points, followers are worth 25 points and notifications are worth 50 points. I gave each reward a different point value to show that digital interactions may hold different levels of importance for users.

Each reward increases the addiction meter by 3%. As it increases, obstacles symbolising responsibilities for example sleeping, studying and working, gradually appear. I wanted to demonstrate how everyday responsibilities can be delayed or ignored for social media interactions and validation.

I wanted the game to have a nostaglic arcade feel so I used a dark background and a bright green snake.The rewards are shown by colourful and recognisable icons while the obstacles appear dark red with a warning sign. This represents how everyday tasks can begin to feel like unwanted interruptions when individuals prioritise social media over their real lives. All my graphics were created using shapes and letters in p5.js.

The game-over screen displays a message stating "YOU GOT CONSUMED" with a question below it asking "Was it enough?". The high score display encourages the player to beat their previous achievement, while the play again option allows them to repeat the same cycle. This creates a paradox as the game criticises excessive digital consumption while at the same time encouraging the player to consume more.

## Research and Inspiration
**Snake – p5.js**
The original p5.jsS snake example buit the foundation for my project. I chose snake because its mechanics of collection, growth and survival could be adapted to show the addictivness of digital consumption. I developed the original game further by implimenting social media interactions, an addiction meter and adding obstacles that represent real life responsibilities. These additions made my game increasingly difficult while giving the original mechanics a new purpose.

https://p5js.org/examples/Games-Snake/

**Ben Grosser – Facebook Demetricator (2012)**
Ben Grosser created a browser extension that removes number statistics from facebook posts. This includes the number of likes, freinds or comments. Grosser questions whether people have become more interested with the number of social interactions they have rather than the interactions itself.

This relates to the concept behind Never Enough, as the player becomes focused on gaining points by collecting likes, followers and notifications while avoiding obstacles that symbolise their real everyday responsibilities. This reflects how an obsession with social media statistics can block people reality.

https://bengrosser.com/projects/facebook-demetricator/

**Winnie Soon and Geoff Cox – Aesthetic Programming (2020)**
In Aesthetic Programming Winnie Soon and Geoff Cox discuss how simple design features on social media, such as facebook's like button, provide immediate satisfaction and encourage interaction.

This relates to Never Enough as I wanted to recreate the feeling of satisfaction associated with social media through gameplay. Every reward collected immediately increases the player's score which motivates them to collect more. However, as the player collects more rewards, the game becomes more difficult. This represents how something that initially provides satisfaction can gradually become harmful when consumed excessively.

https://www.openhumanitiespress.org/books/titles/aesthetic-programming/

## Development Process and Challenges

During the development process I experimented with different grid sizes, snake speeds and how often obstacles appeared. At first, the addiction level increased by 5% each reward, but during testing, I reduced this to 3% to allow for a more gradual progression. I then I increased the number of rewards on the grid and randomised their placements to make the gameplay less predictable.

The first main technical challenge I faced was adapting the original p5.js Snake code to fit my concept. The original game involved collecting one type of reward, whereas my game included three different rewards with each of them having a different meaning. To achieve this, I needed to understand the original code before modifying the scoring, collection and growth mechanics.

Another technical challenge was positioning the obstacles on the grid. Each obstacle occupies six squares so I had to prevent them from overlapping with the snake, rewards or other obstacles. To fix this i used loops and conditional  statements to ensure there was enough space before spawning an obstacle.

## Further Development 
If I were to develop this project further, I would introduce special rewards that grant temporary abilities, such as slowing down the snake or removing obstacles.

I would also experiment with sound effects when collecting likes, followers and notifications. This could increase the feeling of satisfaction for the player with collecting rewards and make the gameplay more resemble social media more.

## Refrences

p5.js Snake example: https://p5js.org/examples/Games-Snake/

p5.js used for drawing shapes, displaying text and interactive features: https://p5js.org

W3Schools used for java script conditional statements: https://www.w3schools.com/js/js_if_else.asp


## Assets
No external images, audio or videos were used. All my assets within my game were created using p5.js
