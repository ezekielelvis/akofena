import { routeTheme, PLAY_URL } from '../data/content.js'
import { PageHero, Rise } from '../organisms/PageHero.js'
import { Arrow } from '../atoms/Arrow.js'
import { padX, btnOutline, story, type } from '../styles/ui.js'

// Page: /game. The features of AKOFENA, drawn from the game itself (akofena.reluspatial.com).
const A = (p) => `${import.meta.env.BASE_URL}akofena/${p}`
const para = (t) => `<p data-s class="${story.para}">${t}</p>`
const row = (heading, body, id = '') => `
  <section ${id ? `id="${id}"` : ''} class="${story.section}" data-story-sec>
    <h2 data-s class="${story.heading}">${heading}</h2>
    <div class="${story.body}">${body}</div>
  </section>`
const shot = (img, alt) => `<figure class="mb-24" data-s><img src="${A(img)}" alt="${alt}" width="960" height="540" loading="lazy" decoding="async" class="w-full aspect-video object-cover rounded-[12px]" /></figure>`
const list = (items) => `<ul class="${story.list}" data-s>${items.map((i) => `<li class="${story.item}">${i}</li>`).join('')}</ul>`

const render = () =>
  PageHero({ label: 'AKOFENA: Blades of the Ancestors', title: 'The game', text: 'Everything you can do in it: play online, run tournaments, train, and take it anywhere. Free, in your browser.' }) +
  Rise(`
  <div class="${story.wrap} ${padX}" data-story>
    ${row('Free, in your browser', [
      'AKOFENA is a fighting game that runs in your browser on a phone, tablet or computer. There is nothing to download, no payment to start and no account needed to play.',
      'Choose a way to play below. Every mode is on the same screen, a tap away.',
    ].map(para).join(''))}

    ${row('Online with friends', shot('media/mode-online.webp', 'Two fighters in an online match, lightning striking') + [
      'Fight anyone, anywhere. Send a friend a link, or give them a six-digit code, and you are in the same match.',
      'Prefer a stranger? <b>Quick Match</b> finds you an opponent, and <b>Ranked</b> puts your results on the line.',
      'Signed in, you can talk to your opponent on voice chat while you play.',
    ].map(para).join(''), 'online')}

    ${row('Tournaments', shot('media/mode-tour.webp', 'A fighter and an elephant charging in a tournament match') + [
      'Run a bracket for your friends, or enter a public tournament.',
      'Matches can be watched live, so a bracket works as a spectator event as well as a contest.',
      'Some tournaments are played for a locked legend: only the champion gets to fight as them.',
    ].map(para).join(''), 'tournaments')}

    ${row('Two players, one screen', shot('media/mode-local.webp', 'Two fighters facing off on one screen') + [
      'Two players on the same device. Use the keyboard, plug in controllers, or play on touch.',
      'No connection needed: pull up a chair and settle it face to face.',
    ].map(para).join(''), 'local')}

    ${row('Versus the CPU', shot('media/mode-cpu.webp', 'A fighter with a musket against the CPU opponent') + [
      'Play on your own against the computer at <b>Easy</b>, <b>Normal</b> or <b>Hard</b>.',
      'It is the place to prove what you learned in training before you take it online.',
    ].map(para).join(''), 'cpu')}

    ${row('Training', list([
      'A guided <b>Basic Training</b> teaches you the controls.',
      'A <b>move list</b> for every fighter, so you can learn one properly.',
      'On the character select, <b>Read more</b> tells you who each legend really was, with history and legend kept apart. The <a href="/legends" class="underline underline-offset-[3px] decoration-line-strong [transition:text-decoration-color_160ms_ease] fine:hover:decoration-(--page)">legends pages</a> of this site go further.',
    ]), 'training')}

    ${row('Controls', list([
      '<b>Touch</b> controls built for phones: a stick and buttons under your thumbs.',
      '<b>Simple mode</b> makes the special moves easy to pull off.',
      '<b>Keyboard and controllers</b> on a computer: plug in a pad and play.',
    ]), 'controls')}

    ${row('On your home screen, even offline', [
      'Add it to your home screen and it opens full screen, like an app.',
      'No internet? Two devices on the same Wi-Fi can pair with a QR code and fight each other.',
    ].map(para).join(''), 'install')}

    ${row('Try it', `<p data-s class="${story.text} flex flex-wrap gap-[12px] mt-8"><a href="${PLAY_URL}" class="${btnOutline} ${type.label}"><span>Play AKOFENA</span>${Arrow()}</a><a href="/legends" class="${btnOutline} ${type.label}"><span>Meet the legends</span>${Arrow()}</a></p>`)}
  </div>`)

export const GamePage = {
  path: '/game', theme: routeTheme.home, title: 'The Game | AKOFENA: Blades of the Ancestors', curtain: 'The Game', render,
}
