import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ImageOff, Music, Video, UploadCloud, Play, Pause, ChevronDown } from 'lucide-react'
import { asset } from '../asset'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}


// Flagship artist — featured in his own hero slot above the roster grid.
const SCOLA = {
  name: 'Scola Dinero',
  tagline: 'Flagship Artist · CTD Entertainment',
  genre: 'R&B',
  photoFile: 'ScolaDineroLogo.jpg',
  videoFile: 'Scola Dinero Video Promovlc.mp4',
  videoPoster: 'scola-dinero-video-poster.jpg',
  bioFile: 'Scola_Dinero_Bio_2026',
  bio: `Scola Dinero, born Rufus Waller on March 2, 1978, is an African-American singer, dancer and musician whose career has run from local stages in the early 1990s to the marquee of one of the most successful harmony groups in R&B. Music and dancing were the childhood dreams, and he has spent more than thirty years living both of them.

He has been active in music since the early 1990s, joining The Perfect Combination in 1992 before building a solo career in parallel by the mid-90s. His debut single, "Let's Get Personal," arrived in 1996, followed by the album "One Love, One Struggle," and in 2007 his third album, "Scola's Lost Treasures."

He is best known as the fifth member of the multi-platinum R&B act Dru Hill, a group he has both written for and sung lead on — including "I Love You," "Old Love" and "I Should Be." Scola joined in 2002 and remained with the group until 2008.

Scola is back with Dru Hill for the group's 30th anniversary and the nationwide History of R&B Tour — twenty dates confirmed across twenty cities, opening at the New Jersey Performing Arts Center and running through the Soul Train Cruise in late 2027. On that stage he is part of the sound the audience came for: thirty years of it, still singing the leads and still moving like a front man.`,
}

// Supporting roster — every artist gets a photo, a song, and a bio.
const ROSTER = [
  {
    key: 'ace-boogie',
    name: 'Ace Boogie',
    aka: 'Mr. Ace',
    genre: 'R&B · Hip-Hop',
    photoFile: 'Ace Boogie Photo.webp',
    photoPosition: 'center 15%',
    bioFile: 'Mr.Ace Official bio.docx',
    bio: `Mr. Ace is a visionary producer, DJ, rapper, poet, TEDx speaker, podcast host, and community builder whose work bridges the worlds of hip hop, reggae, and Rastafari culture. With years of experience producing music, performing on stage, and engaging audiences through speaking and media, he has established himself as a respected voice dedicated to inspiring positive change through art, culture, and education.

Rooted in the principles of Rastafari, Mr. Ace creates thought-provoking hip hop infused with reggae influences, conscious lyricism, and messages of self-awareness, unity, and spiritual growth. His distinctive sound reflects a lifelong commitment to authentic storytelling, cultural preservation, and using music as a catalyst for transformation.

As a seasoned producer and performer, Mr. Ace has spent years crafting music and delivering captivating live performances that connect with audiences on a deeper level. His acclaimed all-vinyl DJ sets blend classic hip hop, reggae, soul, and conscious music into memorable experiences that celebrate culture and community.

Beyond music, Mr. Ace is a TEDx Speaker and podcast host, and the author of "You Are What You Think You Are." As the founder of Nappy Grooves Entertainment, he continues to use music, education, and community engagement to bring people together through concerts, workshops, and cultural events.`,
    song: { title: 'Till The Morning Comes', file: 'Till The Morning Comes.mp3', startAt: 40 },
  },
  {
    key: 'al-casso',
    name: 'Al Casso',
    genre: 'Hip-Hop',
    photoFile: 'Al Casso Photo.webp',
    photoPosition: 'center 58%',
    bioFile: 'Biography_AL_Casso.docx',
    bio: `Born Allen C. Aur, Al Casso was born and raised by a single mother and grew up the oldest of five children in the Lafayette Projects of Baltimore, Maryland. His name and music have been inspired by his life — a life full of great joy and intense sadness. Called "one of the most creative voices in (holy) hip-hop today" by the Baltimore Times Newspaper, Al Casso was given his name by rap artist Noe Money while collaborating on a song entitled "Getting Hotter."

He began his hip-hop career as "Allen B" on a local radio station, where he debuted his first single, "Let's Cut The Bull," which earned regular rotation on WERQ 92.3 FM. While waiting for his break into the recording industry, he left briefly to become a truck driver to help his family meet their financial obligations — but music and performing were never far from his thoughts.

The murder of Al Casso's younger brother brought forth "Missin U," which honors his short life and mourns his untimely death. After a season of hardship, Al Casso found his faith at St. Martin Church of Christ, married his Dominican wife, and has since built a new hip-hop ministry for the building of God's Kingdom — including the song "If There Was A Least In The Kingdom," inspired by his passion for the lost to be saved. He shares great song chemistry with his producer Dwayne "Da-Wiz" Satterfield.`,
    song: { title: 'When Praises Go Up (feat. ATTW 7even)', file: 'When Praises Go Up (feat. ATTW 7even).mp3' },
  },
  {
    key: 'joe-cornaggio',
    name: 'Joe Cornaggio',
    genre: 'Jazz · Instrumental',
    photoFile: 'Joe Cornaggio Photo.webp',
    bioFile: 'Joe Cornaggio Bio.pdf',
    bio: `Guitarist Joe Cornaggio began his professional music career at the age of 14 when he and his band were selected to represent the City of Birmingham, Alabama and perform alongside musicians from Europe at the prestigious Birmingham International Festival of Arts. Members came and went, but opportunities to play and perform as a professional guitarist stayed open to him. Joe also earned a BS in Marketing with an emphasis in Economics from the University of Alabama.

A pivotal moment came when Cleve Eaton — bassist for Count Basie and Ramsey Lewis, considered one of the top three jazz bassists in the world — heard Joe playing in Birmingham and invited him to join his band, The Alabama AllStars. Performing as a trio (bass, drums, guitar), Joe played the band's instrumental melodies and soloed over changes. For over a decade he performed with Cleve, developing a signature style of playing song melodies and improvising.

In 2018 Joe released his first solo EP of original music, "Memories Painted" — positive, upbeat, and melodic. Contributors included Charles DeChant (Hall & Oates), Tommy Calton (1000 Hands Tour with Jon Anderson of YES), John Marsden, and Steady Joseph (1000 Hands Tour, Disney). His playing reflects a recognizable style across a varied range of original music and popular songs.`,
    song: { title: 'Memories Painted', file: 'Memories Painted.mp3', startAt: 5 },
  },
]

function assetPath(filename) {
  return asset(`artists/${filename}`)
}

function PlaceholderSlot({ icon: Icon, label, filename, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-center p-6 border border-dashed border-gold/30 bg-ctd-black/40 ${className}`}
    >
      <Icon size={22} className="text-gold/60" strokeWidth={1.5} />
      <span className="font-body text-[11px] uppercase tracking-wider text-white/40">{label}</span>
      <code className="font-body text-xs text-gold/70 break-all">{filename}</code>
    </div>
  )
}

function ArtistPhoto({ filename, alt, className = '', compact = false, position = 'center' }) {
  const [failed, setFailed] = useState(false)
  if (!filename || failed) {
    if (compact) {
      return (
        <div
          title={`Drop in photo: ${filename || 'photo missing'}`}
          className={`flex items-center justify-center border border-dashed border-gold/30 bg-ctd-black/40 ${className}`}
        >
          <ImageOff size={20} className="text-gold/60" strokeWidth={1.5} />
        </div>
      )
    }
    return (
      <PlaceholderSlot
        icon={ImageOff}
        label="Drop in photo"
        filename={filename || 'photo missing'}
        className={className}
      />
    )
  }
  return (
    <img
      src={assetPath(filename)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  )
}

function ArtistAudio({ song }) {
  const [failed, setFailed] = useState(false)
  if (!song) return null
  if (song.comingSoon) {
    return (
      <div className="flex items-center gap-2 border border-dashed border-gold/25 bg-ctd-black/40 px-3 py-2">
        <Music size={14} className="text-gold/60 shrink-0" />
        <span className="font-body text-xs text-white/40">
          <span className="text-gold/70">{song.title}</span> — audio coming soon
        </span>
      </div>
    )
  }
  if (failed) {
    return <PlaceholderSlot icon={Music} label={`Song · "${song.title}"`} filename={song.file} />
  }
  return <AudioPlayer song={song} onError={() => setFailed(true)} />
}

function clock(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const s = Math.floor(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// Starting any track or video pauses whatever else is playing.
const PLAY_EVENT = 'ctd:media-play'
function announcePlay(el) {
  window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: el }))
}
function usePauseWhenOthersPlay(ref) {
  useEffect(() => {
    const onOther = (e) => {
      if (ref.current && e.detail !== ref.current && !ref.current.paused) ref.current.pause()
    }
    window.addEventListener(PLAY_EVENT, onOther)
    return () => window.removeEventListener(PLAY_EVENT, onOther)
  }, [ref])
}

function AudioPlayer({ song, onError }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(song.startAt || 0)
  const [duration, setDuration] = useState(0)
  usePauseWhenOthersPlay(audioRef)

  const toggle = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) a.play().catch(() => {})
    else a.pause()
  }
  const seek = (e) => {
    const a = audioRef.current
    const t = Number(e.target.value)
    if (a) a.currentTime = t
    setTime(t)
  }
  const pct = duration ? (time / duration) * 100 : 0

  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
      <audio
        ref={audioRef}
        preload="metadata"
        src={assetPath(song.file)}
        onError={onError}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration)
          if (song.startAt) e.currentTarget.currentTime = song.startAt
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={(e) => {
          setPlaying(true)
          announcePlay(e.currentTarget)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${song.title}`}
        className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-gold to-warm text-ctd-black flex items-center justify-center transition-transform duration-200 hover:scale-105"
      >
        {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-body text-xs uppercase tracking-wider text-white/60 truncate">{song.title}</span>
          <span className="font-body text-[11px] text-white/40 tabular-nums shrink-0">
            {clock(time)} / {clock(duration)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step="any"
          value={Math.min(time, duration || 0)}
          onChange={seek}
          aria-label={`Seek ${song.title}`}
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          className="ctd-seek block"
          style={{ '--p': `${pct}%` }}
        />
      </div>
    </div>
  )
}

function ArtistVideo({ filename, poster }) {
  const [failed, setFailed] = useState(false)
  const videoRef = useRef(null)
  usePauseWhenOthersPlay(videoRef)
  if (!filename || failed) {
    return (
      <PlaceholderSlot
        icon={Video}
        label="Drop in promo video"
        filename={filename || 'video missing'}
        className="aspect-video w-full"
      />
    )
  }
  return (
    <video
      ref={videoRef}
      controls
      playsInline
      onPlay={(e) => announcePlay(e.currentTarget)}
      preload="none"
      poster={poster ? assetPath(poster) : undefined}
      src={assetPath(filename)}
      onError={() => setFailed(true)}
      className="w-full aspect-video bg-black object-cover"
    />
  )
}

function ArtistBio({ bio, bioFile, name, clamp = false }) {
  const [open, setOpen] = useState(false)
  if (bio) {
    const paragraphs = bio.split('\n\n').map((para, i) => (
      <p key={i} className="font-body text-sm text-white/60 leading-relaxed mb-3 last:mb-0">
        {para}
      </p>
    ))
    if (!clamp) return <div>{paragraphs}</div>
    return (
      <div>
        <div className="relative">
          <div className={open ? '' : 'max-h-40 overflow-hidden'}>{paragraphs}</div>
          {!open && (
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-ctd-card pointer-events-none" />
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={`${open ? 'Show less of' : 'Read the full bio of'} ${name}`}
          className="mt-3 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-wider text-gold/70 hover:text-gold transition-colors"
        >
          {open ? 'Show less' : 'Read full bio'}
          <ChevronDown size={14} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
    )
  }
  return (
    <div className="flex items-start gap-2 border border-dashed border-gold/25 bg-ctd-black/40 p-4">
      <UploadCloud size={16} className="text-gold/60 shrink-0 mt-0.5" />
      <p className="font-body text-xs text-white/40 leading-relaxed">
        Bio pending — insert text from <code className="text-gold/70">{bioFile}</code>.
      </p>
    </div>
  )
}

function FeaturedArtist() {
  return (
    <motion.div
      variants={fadeUp}
      className="relative rounded-2xl overflow-hidden border border-gold/25 bg-ctd-card mb-10 md:mb-14"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="grid md:grid-cols-5 gap-0">
        {/* Media column */}
        <div className="md:col-span-3 flex flex-col">
          <ArtistVideo filename={SCOLA.videoFile} poster={SCOLA.videoPoster} />
        </div>
        {/* Info column */}
        <div className="md:col-span-2 p-6 md:p-8 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 self-start text-[11px] font-body font-medium tracking-wider uppercase text-gold border border-gold/40 rounded-full px-3 py-1.5">
            {SCOLA.tagline}
          </div>
          <div className="flex items-center gap-4">
            <ArtistPhoto
              filename={SCOLA.photoFile}
              alt={SCOLA.name}
              compact
              className="w-20 h-20 rounded-full border-2 border-gold/40 shrink-0"
            />
            <div>
              <h3 className="font-display text-3xl font-semibold text-white leading-tight">{SCOLA.name}</h3>
              <div className="font-body text-xs tracking-wider uppercase mt-1 text-gold/70">{SCOLA.genre}</div>
            </div>
          </div>
          <ArtistBio bio={SCOLA.bio} bioFile={SCOLA.bioFile} name={SCOLA.name} clamp />
        </div>
      </div>
    </motion.div>
  )
}

function ArtistCard({ artist }) {
  return (
    <motion.div
      variants={fadeUp}
      className="flex flex-col rounded-2xl overflow-hidden border border-ctd-border bg-ctd-card"
    >
      <ArtistPhoto
        filename={artist.photoFile}
        alt={artist.name}
        className="w-full aspect-[4/3]"
        position={artist.photoPosition}
      />
      <div className="flex flex-col gap-4 p-5 flex-1">
        <div>
          <h3 className="font-display text-2xl font-semibold text-white leading-tight">
            {artist.name}
            {artist.aka && <span className="font-body text-sm text-white/40 font-normal"> ({artist.aka})</span>}
          </h3>
          <div className="font-body text-xs tracking-wider uppercase mt-1 text-gold/70">{artist.genre}</div>
        </div>
        <ArtistBio bio={artist.bio} bioFile={artist.bioFile} name={artist.name} clamp />
        <div className="mt-auto pt-1">
          <ArtistAudio song={artist.song} />
        </div>
      </div>
    </motion.div>
  )
}

export default function Roster() {
  return (
    <section id="roster" className="py-32 bg-ctd-dark relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      <div className="section-wrapper">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <motion.div variants={fadeUp} className="section-label mb-5">Our Roster</motion.div>
            <motion.h2 variants={fadeUp} className="display-heading text-5xl md:text-6xl text-white">
              The Artists We{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-warm">
                Champion
              </span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="font-body text-white/50 text-base max-w-sm leading-relaxed">
            A curated roster of boundary-pushing talent representing the full spectrum of the human experience.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={stagger}>
          <FeaturedArtist />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
        >
          {ROSTER.map((artist) => (
            <ArtistCard key={artist.key} artist={artist} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
