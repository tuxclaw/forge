import { useState } from 'react';

const EMOJI_KEYWORDS: Record<string, string[]> = {
  '😀': ['grin','smile','happy'], '😃': ['smiley','happy','grin'], '😄': ['happy','smile','grin','joy'], '😁': ['grin','beaming','happy'], '😆': ['laugh','happy','haha'], '😅': ['sweat','smile','nervous'], '🤣': ['rofl','lol','laugh','rolling'], '😂': ['joy','tears','laugh','cry','lol'], '🙂': ['smile','slight'], '😊': ['blush','happy','smile','shy'], '😇': ['angel','halo','innocent'], '🥰': ['love','hearts','adore'], '😍': ['heart eyes','love','crush'], '🤩': ['star eyes','excited','wow'], '😘': ['kiss','love','wink'], '😗': ['kiss','whistle'], '😚': ['kiss','closed eyes'], '😙': ['kiss','smile'], '😋': ['yummy','tasty','delicious'], '😛': ['tongue','playful'], '😜': ['tongue','wink','crazy','silly'], '🤪': ['crazy','zany','wild'], '😝': ['tongue','squint','yuck'], '🤑': ['money','rich','dollar'], '🤗': ['hug','hugging','embrace'], '🤔': ['think','hmm','wondering'], '😐': ['neutral','meh','blank'], '😑': ['expressionless','blank','annoyed'], '😏': ['smirk','sly','suggestive'], '😒': ['unamused','meh','bored'], '🙄': ['eye roll','eyeroll','annoyed'], '😬': ['grimace','awkward','cringe'], '😌': ['relief','relieved','peace'], '😔': ['sad','pensive','down'], '😪': ['sleepy','tired','sad'], '🤤': ['drool','yummy'], '😴': ['sleep','zzz','tired'], '😷': ['sick','mask','covid','ill'], '🤒': ['sick','fever','thermometer'], '🤕': ['hurt','bandage','injured'], '🤢': ['sick','nausea','green'], '🤮': ['vomit','sick','throw up'], '🥳': ['party','celebrate','birthday'], '😎': ['cool','sunglasses','awesome'], '🤓': ['nerd','geek','glasses'], '🧐': ['monocle','thinking','curious'],
  '👋': ['wave','hello','bye','hi'], '🤚': ['raised hand','stop','palm'], '✋': ['hand','stop','high five'], '🖖': ['spock','vulcan','star trek'], '👌': ['ok','perfect','okay','good'], '🤌': ['pinch','italian','small'], '🤏': ['small','tiny','pinch'], '✌️': ['peace','victory','two'], '🤞': ['crossed fingers','luck','hope'], '🤟': ['love you','ily','rock'], '🤘': ['rock','metal','horns'], '🤙': ['call me','shaka','hang loose'], '👈': ['point left','left'], '👉': ['point right','right'], '👆': ['point up','up'], '👇': ['point down','down'], '👍': ['thumbs up','like','yes','approve'], '👎': ['thumbs down','no','dislike','disapprove'], '✊': ['fist','power','solidarity'], '👊': ['punch','fist bump','hit'], '🤛': ['left fist','bump'], '🤜': ['right fist','bump'], '👏': ['clap','applause','bravo'], '🙌': ['raise hands','hooray','praise','celebrate'], '👐': ['open hands','jazz hands'], '🤝': ['handshake','deal','agree'], '🙏': ['pray','please','thanks','hope'],
  '❤️': ['heart','love','red'], '🧡': ['orange heart','love'], '💛': ['yellow heart','love','friendship'], '💚': ['green heart','love','jealous'], '💙': ['blue heart','love','trust'], '💜': ['purple heart','love'], '🖤': ['black heart','dark','evil'], '🤍': ['white heart','pure','love'], '🤎': ['brown heart','love'], '💔': ['broken heart','sad','breakup'], '💕': ['two hearts','love','pink'], '💞': ['revolving hearts','love'], '💓': ['heartbeat','love','beating'], '💗': ['growing heart','love'], '💖': ['sparkling heart','love','glitter'], '💘': ['arrow heart','cupid','love'], '💝': ['gift heart','love','valentine'],
  '🐶': ['dog','puppy','woof'], '🐱': ['cat','kitty','meow'], '🐭': ['mouse','rodent'], '🐹': ['hamster','cute'], '🐰': ['rabbit','bunny'], '🦊': ['fox','clever'], '🐻': ['bear','teddy'], '🐼': ['panda','bear','cute'], '🐯': ['tiger','cat'], '🦁': ['lion','king'], '🐮': ['cow','moo'], '🐷': ['pig','oink'], '🐸': ['frog','kermit','ribbit'], '🐵': ['monkey','ape'], '🐔': ['chicken','hen'], '🐧': ['penguin','bird'], '🐦': ['bird','tweet'], '🦅': ['eagle','bird','usa'], '🦉': ['owl','wise','bird'], '🐺': ['wolf','howl'], '🐴': ['horse','neigh'], '🦄': ['unicorn','magic','fantasy'], '🐝': ['bee','honey','buzz'], '🐛': ['bug','insect'], '🦋': ['butterfly','pretty'], '🐌': ['snail','slow'], '🐞': ['ladybug','bug'],
  '🍎': ['apple','fruit','red'], '🍕': ['pizza','food','italian'], '🍔': ['burger','hamburger','food'], '🍟': ['fries','chips','food'], '🌮': ['taco','mexican','food'], '🍣': ['sushi','japanese','food'], '🍜': ['ramen','noodles','soup'], '🍝': ['pasta','spaghetti','italian'], '🍰': ['cake','dessert','sweet'], '🎂': ['birthday cake','celebration'], '🍪': ['cookie','biscuit','sweet'], '🍩': ['donut','doughnut','sweet'], '🍫': ['chocolate','candy','sweet'], '☕': ['coffee','hot','drink','cafe'], '🍵': ['tea','green tea','drink'], '🍺': ['beer','drink','alcohol'], '🍷': ['wine','drink','alcohol','red'], '🥤': ['soda','drink','cup'], '🧃': ['juice','box','drink'],
  '💻': ['computer','laptop','code','dev'], '📱': ['phone','mobile','cell'], '⌨️': ['keyboard','type','code'], '🖥️': ['desktop','monitor','screen'], '🖨️': ['printer','print'], '🖱️': ['mouse','click'], '💾': ['floppy','save','disk'], '💿': ['cd','disc','dvd'], '📷': ['camera','photo'], '📹': ['video','camera','record'], '🎥': ['movie','film','cinema'], '📺': ['tv','television','watch'], '📻': ['radio','music','listen'], '💡': ['idea','light','bulb','bright'], '🔦': ['flashlight','light'], '⏰': ['alarm','clock','time','wake'], '🔑': ['key','lock','password'], '🔒': ['lock','secure','locked'], '🔓': ['unlock','open','unlocked'], '💰': ['money','bag','rich'], '💳': ['credit card','pay','bank'],
  '⭐': ['star','favorite','rating'], '🌟': ['star','glow','shine'], '✨': ['sparkle','stars','magic','cute'], '💫': ['dizzy','star','sparkle'], '🔥': ['fire','hot','flame','lit','lit af'], '💥': ['boom','explosion','crash'], '⚡': ['lightning','thunder','electric','fast','zap'], '🌈': ['rainbow','colorful','pride'], '☀️': ['sun','sunny','bright','morning'], '🌙': ['moon','night','crescent'], '❄️': ['snow','cold','winter','ice'], '💎': ['diamond','gem','jewel','precious'], '🔮': ['crystal ball','magic','future','predict'], '♻️': ['recycle','green','eco'], '☮️': ['peace','hippie'], '⚛️': ['atom','science','physics'],
  '🏁': ['checkered','racing','finish','done'], '🚩': ['red flag','warning','flag'], '🏳️‍🌈': ['rainbow flag','pride','lgbtq'], '🇺🇸': ['usa','america','flag'], '🇬🇧': ['uk','britain','flag'], '🇨🇦': ['canada','flag'], '🇯🇵': ['japan','flag'], '🇩🇪': ['germany','flag'], '🇫🇷': ['france','flag'], '🇧🇷': ['brazil','flag'], '🇲🇽': ['mexico','flag'], '🇮🇳': ['india','flag'], '🇰🇷': ['korea','flag'], '🇨🇳': ['china','flag'], '🇦🇺': ['australia','flag'],
};

const EMOJI_CATEGORIES = {
  'Smileys': ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','😊','😇','🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🫢','🫣','🤫','🤔','🫡','🤐','🤨','😐','😑','😶','🫥','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥴','😵','🤯','🥳','🥸','😎','🤓','🧐'],
  'Gestures': ['👋','🤚','🖐️','✋','🖖','🫱','🫲','🫳','🫴','👌','🤌','🤏','✌️','🤞','🫰','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','🫵','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','👐','🤲','🤝','🙏'],
  'Hearts': ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❤️‍🔥','❤️‍🩹','❣️','💕','💞','💓','💗','💖','💘','💝','💟'],
  'Animals': ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐻‍❄️','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🐔','🐧','🐦','🐤','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🪱','🐛','🦋','🐌','🐞'],
  'Food': ['🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🫑','🌽','🥕','🫒','🧄','🧅','🥔','🍠','🥐','🥖','🍞','🥨','🥯','🧀','🍕','🌭','🍔','🍟','🍿','🧂','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖'],
  'Objects': ['⌚','📱','💻','⌨️','🖥️','🖨️','🖱️','🖲️','🕹️','🗜️','💾','💿','📀','📼','📷','📸','📹','🎥','📽️','🎞️','📞','☎️','📟','📠','📺','📻','🎙️','🎚️','🎛️','🧭','⏱️','⏲️','⏰','🕰️','💡','🔦','🕯️','🪔','🧯','🛢️','💰','💴','💵','💶','💷','🪙','💸','💳','🧾'],
  'Symbols': ['⭐','🌟','✨','💫','🔥','💥','⚡','🌈','☀️','🌤️','⛅','🌥️','☁️','🌦️','🌧️','⛈️','🌩️','🌪️','🌫️','🌬️','❄️','☃️','⛄','🌙','🌛','🌜','🌚','🌝','🌞','🪐','🌍','🌎','🌏','💠','🔮','🧿','🪬','♻️','☮️','✝️','☪️','🕉️','☸️','🪯','✡️','🔯','🕎','☯️','☦️','🛐','⛎','♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓','🆔','⚛️','🉑','☢️','☣️'],
  'Flags': ['🏁','🚩','🎌','🏴','🏳️','🏳️‍🌈','🏳️‍⚧️','🏴‍☠️','🇺🇸','🇬🇧','🇨🇦','🇦🇺','🇩🇪','🇫🇷','🇯🇵','🇰🇷','🇨🇳','🇮🇳','🇧🇷','🇲🇽','🇷🇺','🇮🇹','🇪🇸','🇳🇱','🇸🇪','🇳🇴','🇩🇰','🇫🇮','🇵🇱','🇨🇭','🇦🇹','🇧🇪','🇮🇪','🇵🇹','🇬🇷','🇹🇷','🇮🇱','🇸🇦','🇦🇪','🇿🇦','🇳🇬','🇪🇬','🇰🇪','🇦🇷','🇨🇱','🇨🇴','🇵🇪','🇻🇪','🇪🇨','🇧🇴','🇵🇾','🇺🇾','🇬🇹','🇭🇳','🇸🇻','🇳🇮','🇨🇷','🇵🇦','🇨🇺','🇯🇲','🇭🇹','🇩🇴','🇵🇷'],
};

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

export const EmojiPicker = ({ onSelect, onClose }: EmojiPickerProps) => {
  const [activeCategory, setActiveCategory] = useState('Smileys');
  const [search, setSearch] = useState('');

  const categories = Object.entries(EMOJI_CATEGORIES);
  const allEmojis = Object.values(EMOJI_CATEGORIES).flat();
  const emojis = search
    ? allEmojis
    : EMOJI_CATEGORIES[activeCategory as keyof typeof EMOJI_CATEGORIES] || [];

  return (
    <div
      className="w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-github-border bg-github-card shadow-glow overflow-hidden"
      role="dialog"
    >
      {/* Category tabs */}
      <div className="flex gap-1 px-2 pt-2 pb-1 overflow-x-auto scrollbar-none">
        {categories.map(([name]) => (
          <button
            key={name}
            className={`px-2 py-1 text-xs rounded-md whitespace-nowrap transition-colors ${
              activeCategory === name
                ? 'bg-github-accent/20 text-github-accent'
                : 'text-github-text-secondary hover:text-github-text hover:bg-github-border/50'
            }`}
            onClick={() => setActiveCategory(name)}
            type="button"
          >
            {name}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="px-2 pb-2">
        <input
          className="input !py-1.5 !text-sm"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />
      </div>

      {/* Emoji grid */}
      <div className="h-52 overflow-y-auto px-2 pb-2">
        <div className="grid grid-cols-8 gap-0.5">
          {emojis
            .filter((e) => {
              if (!search) return true;
              const q = search.toLowerCase();
              if (e.includes(q)) return true;
              const keywords = EMOJI_KEYWORDS[e];
              return keywords?.some((k) => k.includes(q));
            })
            .map((emoji) => (
              <button
                key={emoji}
                className="w-8 h-8 flex items-center justify-center text-xl hover:bg-github-border/50 rounded-md transition-colors"
                onClick={() => { onSelect(emoji); onClose(); }}
                type="button"
              >
                {emoji}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};
