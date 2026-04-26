import { useState } from 'react';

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
  const emojis = EMOJI_CATEGORIES[activeCategory as keyof typeof EMOJI_CATEGORIES] || [];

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
            .filter((e) => !search || e.includes(search))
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
