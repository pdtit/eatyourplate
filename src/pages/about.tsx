import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function About(): JSX.Element {
  return (
    <Layout title="About" description="Belgian roots, family kitchen memories, and a love of baking at home in Washington.">
      <main className="about-page">
        <article className="about-story">
          <p className="section-kicker">THE STORY BEHIND THE APRON</p>
          <h1>A little taste of home.</h1>
          <p className="about-lead">Belgian roots. A Washington kitchen. And a love of good food that started long before this website.</p>
          <h2>It started in their kitchens</h2>
          <p>When I think about where my love of baking began, I think of my mom and grandma, always in the kitchen. Turning every-day, affordable ingredients into something special was their magic. Those memories are still with me: the comfort of something being made, the anticipation of sitting down together, and the feeling that good food was one of the ways we cared for each other.</p>
          <p>Over time, those memories became an invitation to try things myself. Baking is my way of keeping a little of that feeling alive, one loaf, one cake, and one shared meal at a time.</p>
          <h2>Belgium to Washington</h2>
          <p>My Belgian roots have a lot to do with what I look for in food: something comforting, full of flavor, and worth taking a little time over. After five years living in Washington, USA, I still find myself longing for those familiar tastes of home.</p>
          <p>Making them in my own kitchen helps bridge the distance. Some days that means baking bread; other days it means trying something new. Either way, the goal is the same: good food and the simple pleasure of sharing it.</p>
          <h2>A home cook, not a restaurant chef</h2>
          <p>Eat Your Plate is a place to collect that journey. You'll find recipes, small kitchen tips, and notes about the products I use along the way. Nothing needs to be restaurant-perfect. A flour-dusted counter and something delicious on the table are more than enough.</p>
          <p>I hope you find something here that brings a little warmth to your own kitchen.</p>
          <h2>Eat Your Plate: Meaning</h2>
          <p>Eat Your Plate is the literal translation of the Flemish expression "eet je bord op" (in proper Dutch, it would be "eet je bord leeg") — it means finishing everything on your plate. I like to think that it was my mom's way to find out if I truly enjoyed the meal she prepared. And trust me, while I'm convinced every meal was made with love, I didn't like everything she cooked. lol.</p>
          <p>Not emptying your plate was not an option, unless you didn't care about not watching TV that evening, or missing the dessert that followed.</p>
          <Link className="hero-link" to="/">Back to the kitchen <span aria-hidden="true">↗</span></Link>
        </article>
      </main>
    </Layout>
  );
}
