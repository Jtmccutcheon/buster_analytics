import { useEffect, useState } from 'react';
import { BusterSymbol } from './BusterSymbol';

export const Buster = ({ buster, setHoveredBuster, width }) => {
  const [avatarUrl, setAvatarUrl] = useState(buster.avatarUrl);

  useEffect(() => {
    let active = true;
    const fallbackUrl = `https://cdn.discordapp.com/embed/avatars/${Math.floor(Math.random() * 5) + 1}.png`;

    const checkImage = async () => {
      try {
        const response = await fetch(buster.avatarUrl, {
          method: 'HEAD',
          mode: 'cors',
        });
        if (active) {
          setAvatarUrl(response.ok ? buster.avatarUrl : fallbackUrl);
        }
      } catch {
        if (active) {
          setAvatarUrl(fallbackUrl);
        }
      }
    };

    checkImage();
    return () => {
      active = false;
    };
  }, [buster.avatarUrl]);

  return (
    <div
      key={buster.id + buster.shape + buster.color}
      id={buster.id}
      className="stats_selected"
    >
      <div className="seleceted_group">
        <img
          className={width > 600 ? 'avatar' : 'small_avatar'}
          src={avatarUrl}
          alt='discord_avatar'
          onMouseEnter={
            setHoveredBuster ? () => setHoveredBuster(buster) : () => {}
          }
          onMouseLeave={
            setHoveredBuster ? () => setHoveredBuster(null) : () => {}
          }
        ></img>
        <div className="stats_selected_buster">
          <div className="stats_selected_buster_username">
            {buster.username}
          </div>
        </div>
      </div>
      <BusterSymbol buster={buster} />
    </div>
  );
};
