const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const songTitleEl = document.getElementById('song-title');
const artistNameEl = document.getElementById('artist-name');
const lyricsContentEl = document.getElementById('lyrics-content');
const lyricsButton = document.querySelector('.lyrics-button');
const lyricsSection = document.querySelector('.lyrics-section');
const shuffleButton = document.querySelector('.shuffle-button');

const songs = [
  {
    title: 'Wake Up',
    artist: 'Chris Brown',
    source: '/media/songs/Wake-up.flac',
    cover: '/media/album/wake-up.jpg',
    lyrics: `[00:09.74] I, I get whole lotta problems
                [00:14.34] Tryna see 'em turn into dollars, so I'm here
                [00:18.04] I can see the money bring problems
                [00:20.23] Only when you came up from the bottom, though I hear
                [00:24.08] Mama say, "As soon as they cross you
                [00:25.98] Even if you know they ain't got you, I'm here"
                [00:29.70] I just say the Rollie came bussin'
                [00:31.64] Rollin' with them niggas can't trust
                [00:33.71] Oh, I got racks, whole lotta money
                [00:37.58] I ain't never gotta worry 'bout it 'cause I got plaques
                [00:41.96] Whole lotta commas, tryna be the one 'fore the summer come
                [00:45.57] I got tracks into ridin' Maybachs
                [00:49.28] Feel a way, but where was they at?
                [00:50.84] So why not stack?
                [00:53.00] If it only take practice
                [00:54.73] Bankroll ain't matchin' they captions, I hear
                [00:58.41] We should go and wake up
                [01:00.53] Even though I know it ain't much, still I'm here
                [01:04.64] I don't wanna fake love
                [01:06.24] Even though I know it's fake love, all I feel
                [01:10.14] We should go and wake up
                [01:12.21] Even though I know it ain't much, still I'm here
                [01:16.36] I don't wanna fake love
                [01:17.98] Even though I know it's fake love
                [01:20.87] Got whole lotta problems
                [01:23.99] Lot of niggas turned down the squabbles, so I'm here
                [01:27.47] Jealousy, the money bring problems
                [01:29.36] 45 right beside the wallet, don't try here
                [01:33.39] Mama say, "As soon as they cross you
                [01:35.25] That's when you know that God got you, I'm here"
                [01:38.73] I'm just glad this 40 ain't bussin'
                [01:40.83] Walkin' with some steppers that'll touch you, I got
                [01:44.99] We should go and wake up
                [01:46.37] Tell them people we don't give a fuck, this my year
                [01:50.44] Even though, it ain't much
                [01:52.16] I'm the one that went and spent a dub on my ear
                [01:56.46] I just wanna wake up
                [01:58.35] I just wanna wake up
                [02:00.20] All I hear
                [02:02.17] I just wanna wake up
                [02:03.91] I just wanna wake up
                [02:07.27] I, I just wanna wake up
                [02:09.94] Find another way to run it up, so I'm here
                [02:13.49] Why they wanna break us?
                [02:15.01] You ain't seen where I came from, no idea
                [02:19.15] I know money make blessings
                [02:20.82] They should know we ain't stressing, I'm here
                [02:25.01] Since the Rollie came crusted
                [02:26.96] Order up the Rolls-Royce truck, I'll cry here
                [02:29.96]`,
  },
  {
    title: '679',
    artist: 'William Singe',
    source: '/media/songs/679.flac',
    cover: '/media/album/679.jpg',
    lyrics: `[00:01.00]Oh oh
                [00:04.07]Oh oh
                [00:07.04]Oh oh oh oh
                [00:09.46]I'm like, yeah, she's fine
                [00:12.09]Wonder when she'll be mine
                [00:14.75]She walk past, I press rewind
                [00:17.53]Just to see that ass one more time
                [00:20.36]And I got this sewed up
                [00:22.49]Fory Boyz, they know us
                [00:25.26]All fast money, no slow bucks
                [00:28.14]No one can control us
                [00:31.01]Yeah, baby
                [00:33.43]Baby girl, you're so damn fine though
                [00:36.09]I'm tryna know if I could hit it from behind though
                [00:39.07]I'm sipping on you like some fine wine though
                [00:42.27]And when it's over, I press rewind though
                [00:44.90]You talking bands, girl, I got it
                [00:47.47]Benjamins all in my pocket
                [00:50.44]I traded in my trues for some robins
                [00:53.15]He playing Batman, Fetty's gon' rob him
                [00:56.01]I got a Glock in my 'rari, seventeen shots, no thirty-eight
                [01:01.89]I got a Glock in my 'rari, seventeen shots, no thirty-eight
                [01:06.43]I'm like, yeah, she's fine
                [01:08.34]I wonder when she'll be mine
                [01:11.15]She walk past, I press rewind
                [01:14.15]To see that ass one more time
                [01:16.70]And I got this sewed up
                [01:18.92]Remy Boyz, they know us
                [01:22.01]All fast money, no slow bucks
                [01:24.68]No one can control us
                [01:27.39]Yeah, baby
                [01:29.99]No you can't control me
                [01:32.69]All these suits sittin' actin' like they know me
                [01:35.56]This shit is more than money dog it runs so deep
                [01:38.42]So this my vow, take it back to the old me
                [01:41.01]Oh yeah, yeah, yeah
                [01:46.62]This shit is more than money dog it runs so deep
                [01:50.16]This my vow take it back to the old me`,
  },
  {
    title: 'Slide',
    artist: 'Chris Brown',
    source: '/media/songs/Slide.flac',
    cover: '/media/album/slide.jpg',
    lyrics: `[00:01.67]Yeah, yeah
                [00:04.07]What did I?
                [00:07.09]Ooh, yeah
                [00:11.18]July, girl, it's time for us to be close
                [00:13.86]You got what I want, tryna rock the boat
                [00:16.70]If I take a drive to come pick you up
                [00:19.39]Then you comin' by and we makin' love
                [00:22.28]So get dressed, pack a bag 'cause I'm on my way
                [00:25.14]Girl, you sexy in my favorite lingerie
                [00:27.89]You know I feel a vibe and you tryna fuck
                [00:30.68]So come through for the night, baby girl, it's up
                [00:33.63]Can you come through?
                [00:35.44]I can pour you wine, ease your mind, get you right
                [00:38.38]Lay you down, how you like me too
                [00:42.03]I'll let you decide, girl, we got all night
                [00:43.84]Baby girl, just let me know the mood (yeah)
                [00:47.84]Can tell you on by the way you textin'
                [00:50.42]Girl, I'll pull up when you send a message
                [00:53.13]Call up a Lyft and send 'em my direction
                [00:55.58]I wanna know if you gon' slide (slide, come over)
                [00:59.83]Promise you ain't gon' regret your decision, baby, slide (slide)
                [01:04.21]Baby, I'm tryna be the one to grant all your wishes
                [01:07.55]Baby, slide (come over)
                [01:11.24]It ain't too late for you to hit my line now
                [01:14.38]I just need for you to make your mind up
                [01:17.94]Just slide
                [01:19.26]Left to right
                [01:21.48]When you dancin' with me, girl, you should meet me in private
                [01:24.65]Sex all night
                [01:27.14]The way you eye fuckin' me, girl, you already decided (oh)
                [01:31.05]I know what you need, yeah
                [01:33.14]Girl, your energy, your ass is stayin' the night
                [01:36.81]What's it gonna be, yeah? (Oh)
                [01:38.55]I'll shoot you my location on a text
                [01:40.74]Girl, can you come through? (Yeah)
                [01:43.40]I can pour you wine, ease your mind, get you right
                [01:46.04]Lay you down, how you like me too
                [01:49.82]I'll let you decide, girl, we got all night
                [01:51.63]Baby girl, just let me know the mood, yeah (oh, just let me know the mood)
                [01:55.69]Can tell you on by the way you textin'
                [01:58.04]Girl, I'll pull up when you send a message
                [02:00.87]Call up a Lyft and send 'em my direction
                [02:02.99]I wanna know if you gon' slide (yeah, slide, come over)
                [02:07.80]Promise you ain't gon' regret your decision
                [02:09.67]Baby, slide (no, just)
                [02:11.98]Baby, I'm tryna be the one to grant all your wishes
                [02:15.18]Baby, slide (come over)
                [02:18.75]It ain't too late for you to hit my line now
                [02:21.94]I just need for you to make your mind up (ooh, yeah)
                [02:26.17]Just slide`,
  },
  {
    title: "I'm Gonna Be",
    artist: 'Post Malone',
    source: '/media/songs/Im-Gonna-Be.flac',
    cover: '/media/album/post.jpg',
    lyrics: `[length:03:20.72]
                [00:02.79]Can you feel it?
                [00:06.25]Can you feel it?
                [00:10.50]Can you feel it?
                [00:14.51]Can you feel it?
                [00:16.41]Pop the top, fill my cup up, yeah
                [00:20.38]Keep 'em pourin' 'til I'm fucked up, oh yeah
                [00:24.39]Diamond Simon with my shirt tucked, yeah
                [00:28.66]Mink was 80K that's fucked up, oh yeah (wow)
                [00:32.90]Hey, I'll rock the shit but not for long (not for, not for long)
                [00:38.16]Then I'll go cop another one ('nother one)
                [00:42.15]Some people think I'm livin' wrong (livin' wrong, hey, hey)
                [00:46.16]We live this life but not for long, so
                [00:48.64]I'm gonna be what I want, what I want, what I want, yeah (yeah)
                [00:52.39]I'm gonna do what I want, when I want, when I want, yeah (yeah)
                [00:56.64]I'm goin' hard 'til I'm gone, 'til I'm gone
                [00:58.54]'Til I'm gone, yeah (gone, yeah)
                [01:01.54]Can you feel it?
                [01:03.28]Can you feel it?
                [01:04.69]I'm gonna be what I want, what I want
                [01:06.60]What I want, yeah (I wanna be)
                [01:08.59]I'm gonna do what I want, when I want
                [01:10.58]When I want, yeah (I wanna be)
                [01:12.58]I'm goin' hard 'til I'm gone, 'til I'm gone
                [01:14.34]'Til I'm gone, yeah ('til I'm gone, 'til I'm gone)
                [01:17.49]Can you feel it? (uh huh)
                [01:19.49]Can you feel it? (uh huh)
                [01:21.73]Hey, why you so mad? (why you so mad?)
                [01:24.25]Never look back (never look back)
                [01:25.74]Can't let up the gas, we movin' so fast, yeah, let's make it last
                [01:29.49]Yeah, I'm on to you, mm-mm (damn)
                [01:31.49]You're too comfortable, aye aye
                [01:33.49]Who you talkin' to, mm-mm
                [01:35.74]Ain't no time for you, aye (ooh)
                [01:37.63]I do what I want, Tom Ford on the yacht, ooh (wow)
                [01:41.89]Richard Mille my watch, thousand dollar Crocs, ooh (ooh)
                [01:45.87]They tryna tell me that it's luck
                [01:48.12]You probably think I made it up
                [01:50.12]I got it all, it ain't enough
                [01:51.79]But I'm still gonna run it up, so (ooh)
                [01:53.54]I'm gonna be what I want, what I want
                [01:55.54]What I want, yeah (what I want)
                [01:57.54]I'm gonna do what I want, when I want
                [01:59.27]When I want, yeah (what I want, what I want, yeah)
                [02:01.53]I'm goin' hard 'til I'm gone, 'til I'm gone
                [02:03.54]'Til I'm gone, yeah ('til I'm gone, 'til I'm gone, 'til I'm gone)
                [02:06.28]Can you feel it? (ooh)
                [02:08.28]Can you feel it? (hey)
                [02:09.66]I'm gonna be what I want, what I want
                [02:11.83]What I want, yeah (what I want, what I want)
                [02:13.84]I'm gonna do what I want, when I want
                [02:15.83]When I want, yeah (what I want, what I want)
                [02:17.83]I'm goin' hard 'til I'm gone, 'til I'm gone
                [02:19.83]'Til I'm gone, yeah ('til I'm gone, 'til I'm gone, 'til I'm gone)
                [02:22.59]Can you feel it? (ooh)
                [02:24.58]Can you feel it?
                [02:26.98]Ever since I got a taste I've been goin' (goin')
                [02:30.37]Every chip out on the table bitch I'm all in (aye)
                [02:36.28]I'm gonna be (aye)
                [02:40.12]I'm gonna be (bitch, I'm gonna be)
                [02:42.39]I'm gonna be what I want, what I want
                [02:44.30]What I want, yeah (God damn, God damn)
                [02:46.29]I'm gonna do what I want, when I want
                [02:48.30]When I want, yeah (what I want, what I want)
                [02:50.29]I'm goin' hard 'til I'm gone, 'til I'm gone,
                [02:52.31]'Til I'm gone, yeah ('til I'm gone, 'til I'm gone, 'til I'm gone)
                [02:55.04]Can you feel it? (Can you feel it?)
                [02:57.06]Can you feel it? (Feel it)
                [03:01.21]Can you feel it?
                [03:05.20]Can you feel it?
                [03:09.21]Can you feel it? (I wanna be)
                [03:13.46]Can you feel it?`,
  },
  {
    title: 'Residuals',
    artist: 'Chris Brown',
    source: '/media/songs/Residuals.flac',
    cover: '/media/album/residuals.jpg',
    lyrics: `[00:16.95] Don't know when my nights became so complicated
                [00:21.25] Can't recall my mornings ever being this faded
                [00:25.41] Maybe this is karma, definition of jaded, oh
                [00:29.67] This stays on my mind, this stays on my mind
                [00:33.70] Tryna put a muzzle on my crazy feelings
                [00:37.70] One minute I'm cool and then the next, I'm tripping, no
                [00:41.77] With somebody new, I swear she done deserted
                [00:46.28] Wasted on my mind, she still on my mind
                [00:50.37] Do we build it up, build it up
                [00:53.63] Just to let it wash away?
                [00:57.93] Tell me did I lace you up, lace you up
                [01:01.77] Just to watch you run away?
                [01:05.47] Please tell me who?
                [01:10.14] Who's getting all my love? (Love)
                [01:11.96] Who's getting all my love? (My love)
                [01:14.72] Tell me who?
                [01:18.56] Who's getting all my time?
                [01:20.29] All of that used to be mine, oh
                [01:23.26] Who did you teach what I taught ya? (Oh)
                [01:25.55] Better not give him my nickname
                [01:27.53] I don't like thinking about it
                [01:28.85] I swear that it's wearing me down, no
                [01:31.40] But tell me who?
                [01:35.38] Who's getting all of my?
                [01:37.25] Who's getting all of my residuals?
                [01:40.39] (Who?)
                [01:43.43] Who's getting all of my?
                [01:45.58] Who's getting all of my residuals?
                [01:48.71] (Who?)
                [01:51.86] Who's getting all of my?
                [01:53.75] Who's getting all of my residuals?
                [01:57.07] Made it clear you didn't wanna see the sequel
                [02:01.22] I was lying when I said the feeling's mutual, oh
                [02:05.05] It took some time to realize that we're different people
                [02:09.43] And love is blind, I see love is blind
                [02:13.33] Do we build it up, build it up
                [02:16.65] Just to let it wash away?
                [02:20.80] And tell me did I lace you up, lace you up
                [02:24.70] Just to watch you run away?
                [02:28.91] Please tell me who?
                [02:33.52] Who's getting all my love? (Who's getting? Love)
                [02:35.84] Who's getting all my love? (My love)
                [02:38.09] And tell me who?
                [02:41.98] Who's getting all my time? (My time, no)
                [02:44.17] All of that used to be mine, oh (believe it)
                [02:46.65] Who did you teach what I taught ya? (Oh)
                [02:48.71] Better not give him my nickname
                [02:50.44] I don't like thinking about it
                [02:52.04] I swear that it's wearing me down, no
                [02:54.57] But tell me who (so tell me who, yeah)
                [02:58.49] Who's getting all of my? (My)
                [03:00.68] Who's getting all of my (oh) residuals?
                [03:03.91] (Who)
                [03:12.10] (Who)
                [03:15.36]`,
  },
  {
    title: 'Birds of A Feather',
    artist: 'Billie Eilish',
    source: '/media/songs/birds-of-a-feather.flac',
    cover: '/media/album/birds.jpg',
    lyrics: `[00:01.90](I want you to stay)
                [00:03.54]I want you to stay
                [00:07.98]'Til I'm in the grave
                [00:12.58]'Til I rot away, dead and buried
                [00:17.09]'Til I'm in the casket you carry
                [00:21.71]If you go, I'm goin' too, uh
                [00:26.15]'Cause it was always you (alright)
                [00:30.76]And if I'm turnin' blue, please don't save me
                [00:35.38]Nothin' left to lose without my baby
                [00:41.65]Birds of a feather, we should stick together, I know
                [00:46.11]I said I'd never think I wasn't better alone
                [00:50.67]Can't change the weather, might not be forever
                [00:54.56]But if it's forever, it's even better
                [00:59.82]And I don't know what I'm cryin' for
                [01:04.45]I don't think I could love you more
                [01:09.09]It might not be long, but baby, I
                [01:14.90]I'll love you 'til the day that I die
                [01:20.70]'Til the day that I die
                [01:25.15]'Til the light leaves my eyes
                [01:29.89]'Til the day that I die
                [01:34.91]I want you to see, hmm
                [01:39.35]How you look to me, hmm
                [01:44.00]You wouldn't believe if I told ya
                [01:48.74]You would keep the compliments I throw ya
                [01:53.04]But you're so full of shit, uh
                [01:57.76]Tell me it's a bit, oh
                [02:02.19]Say you don't see it, your mind's polluted
                [02:06.71]Say you wanna quit, don't be stupid
                [02:12.43]And I don't know what I'm cryin' for
                [02:17.67]I don't think I could love you more
                [02:22.25]Might not be long, but baby, I
                [02:29.00]Don't wanna say goodbye
                [02:31.29]Birds of a feather, we should stick together, I know ('til the day that I die)
                [02:35.64]I said I'd never think I wasn't better alone ('til the light leaves my eyes)
                [02:40.13]Can't change the weather, might not be forever ('til the day that I die)
                [02:44.28]But if it's forever, it's even better
                [02:49.98]I knew you in another life
                [02:54.68]You had that same look in your eyes
                [02:59.34]I love you, don't act so surprised`,
  },
  {
    title: 'Bad',
    artist: 'Wave to Earth',
    source: '/media/songs/Bad.flac',
    cover: '/media/album/bad.jpg',
    lyrics: `[00:02.06]How could my day be bad when I'm with you?
                [00:07.11]You're the only one who makes me laugh
                [00:13.23]So how can my day be bad?
                [00:19.62]It's a day for you
                [00:30.02]Lately, life's so boring
                [00:35.34]I've been watching Netflix all day long
                [00:41.48]I thought there would be
                [00:45.72]No things left to watch
                [00:48.12]So I let myself out
                [00:57.69]When I went to the park
                [01:02.22]I recognised you at a glance
                [01:09.41]Face to face, we just smiled
                [01:15.24]We already know that we'll be together (we'll be together)
                [01:26.16]How could my day be bad when I'm with you?
                [01:31.76]You're the only one who makes me laugh
                [01:37.34]So how can my day be bad?
                [01:44.51]It's a day for you, oh, babe
                [01:54.60]Coffee in the morning, you and the sun
                [02:03.64]There's a brown hue in your eyes
                [02:10.56]How pretty it is, I think I'm in love, ooh
                [02:19.86]When I went to the park
                [02:55.34]I recognised you at a glance
                [03:03.07]Face to face, we smiled
                [03:07.58]And I finally held your hands
                [03:16.11]How could my day be bad when I'm with you?
                [03:21.20]You're the only one who makes me laugh
                [03:27.89]So how can my day be bad?
                [03:34.02]It's a day for you, oh, babe
                [03:44.15]How could my day be bad when I'm with you?
                [03:49.48]You're the only one who gives me love
                [03:55.60]So how can my day be bad?
                [04:02.51]It's a day for you, oh, babe`,
  },
  {
    title: 'Get You',
    artist: 'Daniel Caesar(feat. Kali Uchis)',
    source: '/media/songs/Get-you.flac',
    cover: '/media/album/get-you.jpg',
    lyrics: `[00:17.76]Through drought and famine, natural disasters
                [00:24.24]My baby has been around for me
                [00:30.48]Kingdoms have fallen, angels be calling
                [00:37.07]None of that could ever make me leave
                [00:45.14]Every time I look into your eyes, I see it
                [00:53.27]You're all I need
                [00:58.47]Every time I get a bit inside, I feel it
                [01:08.38]Ooh, who would've thought I'd get you?
                [01:20.65]Ooh, who would've thought I'd get you?
                [01:36.17]And when we're makin' love
                [01:42.49]Your cries, they can be heard from far and wide
                [01:48.90]It's only the two of us
                [01:55.05]Everything I need's between those thighs
                [02:02.90]Every time I look into your eyes, I see it
                [02:09.85]You're all I need
                [02:16.02]Every time I get a bit inside, I feel it
                [02:26.22]Ooh, who would've thought I'd get you?
                [02:35.67]Oh yeah, oh yeah, babe
                [02:39.44]Ooh, who would've thought I'd get you?
                [02:53.31]And I'll take some time
                [02:56.87]Just to be thankful
                [02:59.91]That I had days full of you, you
                [03:06.64]Before it winds down into the memories
                [03:13.98]It's all just memories now
                [03:18.07](If you've got someone you like)
                [03:21.47]Don't you love when I come around (feel something that's right)
                [03:25.61](Somebody, just tell somebody)
                [03:28.37]Build you up then I take you down
                [03:30.86](If you've got someone you like)
                [03:34.47]Don't you love when I come around (feel something that's right)
                [03:38.50](Somebody, just tell somebody)
                [03:41.11]Build you up then I take
                [03:44.35]Ooh, who would've thought I'd get you?
                [03:53.53]Oh yeah, oh yeah, babe
                [03:57.22]Ooh, who would've thought I'd get you?
                [04:11.85]This feels like summer
                [04:16.24]Boy, you make me feel so alive
                [04:24.98]Just be my lover
                [04:28.45]Boy, you'll lead me to paradise`,
  },
  {
    title: 'Folded',
    artist: 'Kehlani',
    source: '/media/songs/Folded.flac',
    cover: '/media/album/folded.jpg',
    lyrics: `[00:30.83] It's so silly of me to act like I don't need you bad
                [00:36.74] When all, all I can think about is us since I seen you last
                [00:43.03] I know I didn't have to walk away, all I had to do was ask for space
                [00:50.29] I'm telling you, "Be on your way," when I told you to fall back
                [00:56.29] So can you come pick up your clothes? I have them folded
                [01:04.29] Meet me at the door while it's still open
                [01:10.86] I know it's getting cold out, but it's not frozen
                [01:17.86] So come pick up your clothes, I have them folded
                [01:27.03] I'll let your body decide if this is good enough for ya
                [01:30.24] Already folding it for ya, already folding up for ya
                [01:34.04] I'll let your body decide if this is good enough for ya
                [01:37.62] Already folding it for ya, already folding up for ya
                [01:43.87] No matter what you do to switch the story up
                [01:47.08] I know I made my mark
                [01:50.90] And I would still choose you through it all
                [01:54.24] That's the crazy part, crazy part
                [01:57.90] I don't need no morе empty promises, promise mе that you got it
                [02:02.17] I don't need roses, just need some flowers from my garden
                [02:05.46] Can't you go back to how you loved on me when you started?
                [02:09.17] I'll be here begging for ya
                [02:11.18] You should be giving me love all damn day
                [02:14.63] 'Til the day is done (done)
                [02:19.00] So if you wanna go that way, I'll be waiting up
                [02:24.23] For you to come pick up your clothes, I have them folded
                [02:31.90] Meet me at the door while it's still open
                [02:39.22] I know it's getting cold out, but it's not frozen
                [02:46.13] So come pick up your clothes, I have them folded
                [02:53.24] So come pick up your clothes, I have them folded
                [03:00.34] Meet me at my door while it's still open
                [03:07.31] I know it's getting cold out, but tell me that it's not frozen
                [03:14.36] So come pick up your clothes, I have them folded
                [03:23.58] I'll let your body decide if this is good enough for ya
                [03:26.96] Already folding up for ya, already folding up for ya
                [03:30.19] I'll let your body decide if this is good enough for ya
                [03:33.87] Already folding up for ya, already folding up for ya
                [03:37.25] I'll let your body decide if this is good enough for ya
                [03:40.98] Already folding up for ya, already folding up for ya
                [03:44.64] I'll let your body decide if this is good enough for ya
                [03:47.82] Already folding up for ya, already folding up for ya
                [03:54.42]`,
  },
  {
    title: 'Save Your Tears',
    artist: 'The Weeknd',
    source: '/media/songs/Save-your-tears.flac',
    cover: '/media/album/save-your-tears.jpg',
    lyrics: `[00:02.19]Ooh
                [00:05.53]Na-na, yeah
                [00:09.04]I saw you dancing in a crowded room
                [00:13.12]You look so happy when I'm not with you
                [00:17.18]But then you saw me, caught you by surprise
                [00:21.24]A single teardrop falling from your eye
                [00:25.80]I don't know why I run away
                [00:33.92]I'll make you cry when I run away
                [00:41.59]You could've asked me why I broke your heart
                [00:45.65]You could've told me that you fell apart
                [00:49.72]But you walked past me like I wasn't there
                [00:53.78]And just pretended like you didn't care
                [00:58.32]I don't know why I run away
                [01:06.45]I'll make you cry when I run away
                [01:14.30]Take me back 'cause I wanna stay
                [01:18.31]Save your tears for another
                [01:21.48]Save your tears for another day
                [01:29.64]Save your tears for another day
                [01:37.23]So, I made you think that I would always stay
                [01:42.58]I said some things that I should never say
                [01:46.64]Yeah, I broke your heart like someone did to mine
                [01:50.75]And now you won't love me for a second time
                [01:55.29]I don't know why I run away, oh, girl
                [02:02.86]Said I'll make you cry when I run away
                [02:11.06]Girl, take me back 'cause I wanna stay
                [02:15.27]Save your tears for another
                [02:19.22]I realize that I'm much too late
                [02:23.31]And you deserve someone better
                [02:26.56]Save your tears for another day (ooh, yeah)
                [02:34.68]Save your tears for another day (yeah)
                [02:44.12]I don't know why I run away
                [02:52.23]I'll make you cry when I run away
                [02:59.05]Save your tears for another day, ooh, girl (ah)
                [03:06.46]I said save your tears for another day (ah)
                [03:15.39]Save your tears for another day (ah)
                [03:23.43]Save your tears for another day (ah)`,
  },
  {
    title: 'Trip (Cover)',
    artist: 'Ella Mai',
    source: '/media/songs/Trip.flac',
    cover: '/media/album/ella-trip.jpg',
    lyrics: `[00:02.94] Oooh, yeah, yeah
                [00:10.80] I put my feelings on safety
                [00:13.78] So I don't go shootin' where your heart be
                [00:16.74] 'Cause you take the bullet tryna save me
                [00:19.70] Then I'm left to deal with makin' you bleed
                [00:22.43] And that's a whole lotta love, ain't tryna waste it
                [00:25.08] Like we be runnin' a mile to never make it
                [00:28.11] That's just too bitter for worse, don't wanna taste it
                [00:31.16] That's just too bitter for worse, don't wanna face it
                [00:34.35] But I think that I'm done trippin', I'm trip-trippin'
                [00:38.46] I've been sippin', that's how I control
                [00:41.52] This feelin', you keep givin'
                [00:44.15] You keep on hittin' it, ooh, oh
                [00:46.73] Maybe it's your love, it's too good to be true
                [00:49.22] Baby boy, your love, got me trippin' on you
                [00:51.94] You know your love is big enough, make me trip up on you
                [00:55.10] Yeah, it's big enough, got me trippin' on you, trip-trippin' on you
                [00:59.10] My bad, my bad for, trippin' on you (Trippin' on you)
                [01:04.91] My bad, my bad for, trippin' on you (Trippin' on you)
                [01:10.32] Boy, you know we cool, when I ain't waitin'
                [01:13.03] But I act a fool when I don't get it
                [01:15.89] And I'm steady bruisin' just to save this
                [01:18.88] But I tripped on your love, now I'm addicted
                [01:21.78] And that's a whole lotta love, ain't tryna waste it
                [01:24.55] Like we be runnin' 'em out and never make it
                [01:27.30] That's just too bitter for worse, don't wanna taste it
                [01:30.43] That's just too bitter for worse, don't wanna face it
                [01:33.74] But I think that I'm done trippin', I'm trip-trippin'
                [01:37.66] I've been sippin', that's how I control
                [01:40.89] This feelin', you keep givin'
                [01:43.48] You keep on hittin' it, ooh, oh
                [01:46.00] Maybe it's your love, it's too good to be true
                [01:48.59] Baby boy, your love, got me trippin' on you
                [01:51.36] You know your love is big enough, make me trip up on you
                [01:54.44] Yeah, it's big enough, got me trippin' on you, trip-trippin' on you
                [01:58.69] My bad, my bad for, trippin' on you (Trippin' on you)
                [02:04.29] My bad, my bad for, trippin' on you (Trippin' on you)
                [02:09.93] That's some kind of love, baby (Drip, drip)
                [02:13.10] That's the type of love, make me (Trip, trip, trippin' on you)
                [02:16.46] It's big enough, make me (Drip, drip)
                [02:19.09] It's big enough, got me (Trip, trip, tripping on you)
                [02:22.37] I'm done trippin', I'm trip-trippin'
                [02:25.09] I've been sippin', that's how I control
                [02:28.24] This feelin', you keep givin'
                [02:30.80] You keep on hittin' it, ooh, oh
                [02:33.41] Maybe it's your love, it's too good to be true
                [02:36.09] Baby boy, your love, got me trippin' on you
                [02:38.71] You know your love is big enough, make me trip up on you
                [02:41.93] Yeah, it's big enough, got me trippin' on you, trip-trippin' on you
                [02:46.00] My bad, my bad for trippin' on you (My bad, my bad, my bad, trippin' on you, yeah)
                [02:51.93] My bad, my bad for Trippin' on you (Trippin' on you, trippin' on you, baby)
                [02:57.85] My bad, my bad for, trippin' on you (Trippin' on you)
                [03:00.60] Said I admit I was wrong when I did it
                [03:03.42] My bad, my bad for, trippin' on you (Trippin' on you)
                [03:08.62] Trippin' on you, yeah yeah
                [03:13.05] Ooh, yeah, yeah
                [03:17.41]`,
  },
  {
    title: 'Luther',
    artist: 'Kendrick Lamar & SZA',
    source: '/media/songs/Luther.flac',
    cover: '/media/album/luther.jpg',
    lyrics: `[00:09.75] If this world were mine
                [00:12.35] Hey, Roman numeral seven, bae, drop it like it's hot
                [00:15.98] If this world was mine, I'd take your dreams and make them multiply
                [00:19.34] If this world was mine, I'd take your enemies in front of God
                [00:22.71] Introduce them to that light, hit them strictly with that fire
                [00:26.88] Fah-fah, fah-fah-fah, fah-fah, fah
                [00:33.22] Hey, Roman numeral seven, bae, drop it like it's hot
                [00:36.82] If this world was mine, I'd take your dreams and make them multiply
                [00:40.25] If this world was mine, I'd take your enemies in front of God
                [00:43.86] Introduce them to that light, hit them strictly with that fire
                [00:47.27] It's a vibe, do your dance, let 'em watch
                [00:49.89] She a fan, he a flop, they just wanna kumbaya, nah
                [00:53.78] In this world, concrete flowers grow
                [00:57.12] Heartache, she only doing what she know
                [01:00.53] Weekends, get it poppin' on the low
                [01:03.98] Better days comin' for sure
                [01:05.89] If this world were—
                [01:09.30] If it was up to me
                [01:11.31] I wouldn't give these nobodies no sympathy
                [01:14.76] I'd take away the pain, I'd give you everything
                [01:19.43] I just wanna see you win, wanna see
                [01:21.26] If this world were mine
                [01:22.82] It go in (When you), out (Ride it), do it real slow (Slide)
                [01:26.75] Baby, you a star, strike, pose
                [01:30.26] When I'm (When you), with you (With me), everything goes (Slow)
                [01:33.78] Come and (Put that), put that (On my), on my (Titi), soul (Soul)
                [01:37.18] 'Rari (Red), crown (Stack), wrist (Stay), froze (Really)
                [01:40.77] Drip (Tell me), pound (If you), on the way home (Love me)
                [01:44.27] In this world, concrete flowers grow
                [01:47.67] Heartache, she only doin' what she know
                [01:51.03] Weekends, get it poppin' on the low
                [01:54.52] Better days comin' for sure
                [01:56.36] If this world were—
                [01:59.94] If it was up to me
                [02:01.79] I wouldn't give these nobodies no sympathy
                [02:05.25] I'd take away the pain, I'd give you everything
                [02:09.90] I just wanna see you win, wanna see
                [02:11.62] If this world were mine
                [02:13.48] I can't lie
                [02:14.27] I trust you, I love you, I won't waste your time
                [02:17.13] I turn it off just so I can turn you on
                [02:19.88] I'ma make you say it loud
                [02:22.45] I'm not even trippin', I won't stress you out
                [02:25.84] I might even settle down for you, I'ma show you I'm a pro
                [02:29.88] I'ma take my time and turn it off
                [02:32.08] Just so I can turn you on, baby
                [02:34.57] Weekends, get it poppin' on the low
                [02:37.95] Better days comin' for sure
                [02:39.16] I know you're com—, I know you're comin' for—
                [02:47.76] Better days
                [02:53.16] If this world were mine
                [02:56.66]`,
  },
  {
    title: "She Don't",
    artist: 'Elle Mai',
    source: '/media/songs/She-Dont.flac',
    cover: '/media/album/she-dont.jpg',
    lyrics: `[00:09.75] If this world were mine
                [00:12.35] Hey, Roman numeral seven, bae, drop it like it's hot
                [00:15.98] If this world was mine, I'd take your dreams and make them multiply
                [00:19.34] If this world was mine, I'd take your enemies in front of God
                [00:22.71] Introduce them to that light, hit them strictly with that fire
                [00:26.88] Fah-fah, fah-fah-fah, fah-fah, fah
                [00:33.22] Hey, Roman numeral seven, bae, drop it like it's hot
                [00:36.82] If this world was mine, I'd take your dreams and make them multiply
                [00:40.25] If this world was mine, I'd take your enemies in front of God
                [00:43.86] Introduce them to that light, hit them strictly with that fire
                [00:47.27] It's a vibe, do your dance, let 'em watch
                [00:49.89] She a fan, he a flop, they just wanna kumbaya, nah
                [00:53.78] In this world, concrete flowers grow
                [00:57.12] Heartache, she only doing what she know
                [01:00.53] Weekends, get it poppin' on the low
                [01:03.98] Better days comin' for sure
                [01:05.89] If this world were—
                [01:09.30] If it was up to me
                [01:11.31] I wouldn't give these nobodies no sympathy
                [01:14.76] I'd take away the pain, I'd give you everything
                [01:19.43] I just wanna see you win, wanna see
                [01:21.26] If this world were mine
                [01:22.82] It go in (When you), out (Ride it), do it real slow (Slide)
                [01:26.75] Baby, you a star, strike, pose
                [01:30.26] When I'm (When you), with you (With me), everything goes (Slow)
                [01:33.78] Come and (Put that), put that (On my), on my (Titi), soul (Soul)
                [01:37.18] 'Rari (Red), crown (Stack), wrist (Stay), froze (Really)
                [01:40.77] Drip (Tell me), pound (If you), on the way home (Love me)
                [01:44.27] In this world, concrete flowers grow
                [01:47.67] Heartache, she only doin' what she know
                [01:51.03] Weekends, get it poppin' on the low
                [01:54.52] Better days comin' for sure
                [01:56.36] If this world were—
                [01:59.94] If it was up to me
                [02:01.79] I wouldn't give these nobodies no sympathy
                [02:05.25] I'd take away the pain, I'd give you everything
                [02:09.90] I just wanna see you win, wanna see
                [02:11.62] If this world were mine
                [02:13.48] I can't lie
                [02:14.27] I trust you, I love you, I won't waste your time
                [02:17.13] I turn it off just so I can turn you on
                [02:19.88] I'ma make you say it loud
                [02:22.45] I'm not even trippin', I won't stress you out
                [02:25.84] I might even settle down for you, I'ma show you I'm a pro
                [02:29.88] I'ma take my time and turn it off
                [02:32.08] Just so I can turn you on, baby
                [02:34.57] Weekends, get it poppin' on the low
                [02:37.95] Better days comin' for sure
                [02:39.16] I know you're com—, I know you're comin' for—
                [02:47.76] Better days
                [02:53.16] If this world were mine
                [02:56.66]`,
  },
  {
    title: 'LOVE',
    artist: 'Kendrick Lamar',
    source: '/media/songs/Love.flac',
    cover: '/media/album/love.jpg',
    lyrics: `[00:00.62]Damn, love or lust
                [00:04.61]Damn, all of us
                [Zacari (Kendrick Lamar):]
                [00:07.25]Give me a run for my money
                [00:09.64]There is nobody, no one to outrun me
                [00:12.99](Another world premiere!)
                [00:14.18]So give me a run for my money
                [00:17.63]Sippin' bubbly, feelin' lovely, livin' lovely
                [00:24.03]Just love me
                [00:27.49](I wanna be with you, ay, I wanna be with)
                [00:28.12]Just love me, just love me, just love me
                [00:30.25](I wanna be with you, ay, I wanna be with)
                [00:33.46]Love me
                [00:35.32](I wanna be with you)
                [00:36.11]Love me, just love me
                [Kendrick Lamar (Zacari):]
                [00:38.76]If I didn't ride blade on curb, would you still (love me)?
                [00:42.48]If I minimized my net worth, would you still (love me)?
                [00:46.20]Keep it a hundred, I'd rather you trust me than to (love me)
                [00:49.66]Keep it a whole one hund': don't got you, I got nothin' (Uh, uh)
                [Kendrick Lamar:]
                [00:53.16]Ay, I got somethin'
                [00:56.87]Hol' up, we gon' function, no assumptions
                [01:01.42]Feelin' like Tyson with it
                [01:03.55]Knock it out twice, I'm with it
                [01:05.14]Only for the night, I'm kiddin'
                [01:07.00]Only for life, yeah, homie for life, yeah
                [01:08.82]Only for life, let's get it
                [01:10.94]Hit that shoulder lean
                [01:12.27]I know what comin' over me
                [01:14.95]Backstroke oversea
                [01:16.26]I know what you need
                [01:18.11]Already on ten, all money come in
                [01:20.24]All feeling go out, this feeling don't drought
                [01:22.10]This party won't end
                [Kendrick Lamar (Zacari):]
                [01:24.53]If I didn't ride blade on curb, would you still (love me)?
                [01:27.99]If I minimized my net worth, would you still (love me)?
                [01:31.72]Keep it a hundred, I'd rather you trust me than to (love me)
                [01:35.75]Keep it a whole one hund': don't got you, I got nothin' (Uh, uh)
                [Zacari (Kendrick Lamar):]
                [01:38.74]Give me a run for my money
                [01:40.90]There is nobody, no one to outrun me
                [01:45.71]So give me a run for my money
                [01:49.16]Sippin' bubbly, feelin' lovely, livin' lovely
                [01:55.27]Just love me
                [01:58.16](I wanna be with you, ay, I wanna be with)
                [01:59.75]Just love me, just love me, just love me
                [02:01.61](I wanna be with you, ay, I wanna be with)
                [02:04.53]Love me
                [02:06.65](I wanna be with you)
                [02:07.73]Love me, just love me
                [Kendrick Lamar:]
                [02:09.17]I'm on the way
                [02:09.96]We ain't got no time to waste
                [02:11.03]Popping your gum on the way (love me)
                [02:12.62]Am I in the way?
                [02:13.43]I don't wan' pressure you none
                [02:14.76]I want your blessing today (love me)
                [02:16.35]Oh, by the way, open the door by the way
                [02:18.76]Told you that I'm on the way (love me)
                [02:20.09]I'm on the way, I know connection is vague
                [02:22.21]Pick up the phone for me, babe
                [02:24.12]Damn it, we jammin'
                [02:25.19]Bad attitude from your nanny
                [02:26.25]Curves and your hips from your mammy
                [02:27.85]Remember Gardena, I took the studio Camry
                [02:30.23]I know Top will be mad at me
                [02:31.82]I had to do it, I want your body, your music
                [02:33.95]I bought the big one to prove it
                [02:35.55]Look what you made
                [02:36.34]Told you that I'm on the way
                [02:37.67]I'm like an exit away, yep
                [Kendrick Lamar (Zacari):]
                [02:40.33]If I didn't ride blade on curb, would you still (love me)?
                [02:44.34]If I minimized my net worth, would you still (love me)?
                [02:48.06]Keep it a hundred, I'd rather you trust me than to (love me)
                [02:51.53]Keep it a whole one hund': don't got you, I got nothin' (Uh, uh)
                [Zacari (Kendrick Lamar):]
                [02:54.98]Give me a run for my money
                [02:57.11]There is nobody, no one to outrun me
                [03:01.62]So give me a run for my money
                [03:05.36]Sippin' bubbly, feelin' lovely, livin' lovely
                [03:11.46]Just love me
                [03:13.86](I wanna be with you, ay, I wanna be with)
                [03:15.55]Just love me, just love me, just love me
                [03:18.20](I wanna be with you, ay, I wanna be with)
                [03:20.59]Love me
                [03:22.71](I wanna be with you)
                [03:23.78]Love me, just love me`,
  },
  {
    title: 'Bood Up (Cover)',
    artist: 'Ella Mai',
    source: '/media/songs/Bood-up.flac',
    cover: '/media/album/ella-bood-up.jpg',
    lyrics: `[00:07.39] Yeah yeah, yeah yeah
                [00:10.88] Feelings, so deep in my feelings
                [00:15.92] No, this ain't really like me
                [00:19.23] Can't control my anxiety
                [00:22.79] Feeling, like I'm touching the ceiling
                [00:27.49] When I'm with you I can't breathe
                [00:30.90] Boy, you do something to me
                [00:34.91] Ooh, no I'll never get over you until I find something new
                [00:42.86] That get me high like you do, yeah, yeah
                [00:46.13] Ooh, no I'll never get over you until I find something new
                [00:54.27] That get me high like you do
                [00:57.72] Listen to my heart go ba-do, boo'd up
                [01:00.55] Biddy-da-do, boo'd up
                [01:02.95] Hear my heart go ba-do, boo'd up
                [01:05.89] Biddy-da-do, it just won't stop, it go
                [01:09.98] Ba-do, boo'd up
                [01:12.66] Biddy-da-do, boo'd up
                [01:15.07] Hear my heart go ba-do, boo'd up
                [01:18.36] Biddy-da-do, it just won't stop, it go
                [01:22.12] Oh, how many ways can I say that I need you? Baby, it's true
                [01:29.52] I think I might die without you
                [01:33.05] Feeling all over my body
                [01:37.34] You know how I like it
                [01:41.69] Ain't gotta tell you what to do, yeah, yeah
                [01:45.16] Ooh, no I'll never get over you until I find something new
                [01:52.90] That get me high like you do, yeah yeah
                [01:56.63] Ooh, no I'll never get over you until I find something new
                [02:05.09] That get me high like you do
                [02:07.44] Listen to my heart go ba-do, boo'd up
                [02:10.98] Biddy-da-do, boo'd up
                [02:13.45] Hear my heart go ba-do, boo'd up
                [02:16.64] Biddy-da-do it just won't stop, it go
                [02:19.68] Ba-do, boo'd up
                [02:22.38] Biddy-da-do, boo'd up
                [02:25.36] Hear my heart go ba-do, boo'd up
                [02:28.66] Biddy-da-do, it just won't stop, it go
                [02:32.97] Head over heels in love
                [02:35.05] Right in front of you, ain't gotta look no more baby (Ha)
                [02:38.37] I wanna build this love
                [02:41.02] And everything you want, you ain't gotta ask for
                [02:43.79] You got me boo'd up, boo'd up
                [02:45.14] Boo'd up, boo'd up
                [02:46.75] Told you from the jump I'm the one to choose ya
                [02:49.44] Got me boo'd up, boo'd up
                [02:51.09] Boo'd up, boo'd up
                [02:52.44] Grab me by the waist, baby, pull me closer
                [02:55.43] Ooh, no I'll never get over you until I find something new
                [03:02.94] That get me high like you do, yeah yeah
                [03:06.80] Ooh, no I'll never get over you until I find something new
                [03:14.78] That get me high like you do
                [03:17.97] Listen to my heart go ba-do, boo'd up
                [03:21.13] Biddy-da-do, boo'd up
                [03:23.84] Hear my heart go ba-do, boo'd up
                [03:26.82] Biddy-da-do it just won't stop, it go
                [03:30.61] Ba-do, boo'd up
                [03:33.40] Biddy-da-do, boo'd up
                [03:36.01] Hear my heart go ba-do, boo'd up
                [03:38.83] Biddy-da-do, it just won't stop, it go
                [03:46.61] 
                [03:56.67] This is such a crazy feeling, like
                [03:57.26] I don't want to get too attached, but
                [03:57.52] I feel like I already am
                [03:58.02] My mind's telling me one thing, but
                [03:58.08] I guess I should listen to my heart
                [03:58.69] Right?
                [03:58.80]`,
  },
  {
    title: 'Bitch, Don’t Kill My Vibe',
    artist: 'Kendrick Lamar',
    source: '/media/songs/Dont-kill-my-vibe.flac',
    cover: '/media/album/dont-kill-my-vibe.jpg',
    lyrics: `[00:15.28] I am a sinner who's probably gonna sin again
                [00:20.59] Lord, forgive me!
                [00:23.20] Lord, forgive me!
                [00:25.03] Things I don't understand
                [00:27.56] Sometimes I need to be alone
                [00:32.16] Bitch, don't kill my vibe!
                [00:34.09] Bitch, don't kill my vibe!
                [00:35.82] I can feel your energy from two planets away
                [00:38.98] I got my drink, I got my music
                [00:41.08] I would share it, but today I'm yelling
                [00:43.06] Bitch, don't kill my vibe!
                [00:44.83] Bitch, don't kill my vibe!
                [00:46.53] Bitch, don't kill my vibe!
                [00:48.34] Bitch, don't kill my vibe!
                [00:50.17] Look inside of my soul
                [00:51.35] And you can find gold and maybe get rich
                [00:53.89] Look inside of your soul and you can find out it never exist
                [00:57.18] I can feel the changes
                [00:59.03] I can feel a new life, I always knew life can be dangerous
                [01:02.56] I can say that I like a challenge and you tell me it's painless
                [01:06.10] You don't know what pain is
                [01:08.07] How can I paint this picture
                [01:09.68] When the color blind is hangin' wit' ya?
                [01:11.61] Fell on my face and awoke with a scar
                [01:13.37] Another mistake livin' deep in my heart
                [01:15.10] Wear it on top of my sleeve in a flick
                [01:16.95] I can admit that it did look like yours
                [01:18.84] Why you resent every making of his?
                [01:20.55] Tell me your purpose is petty again
                [01:22.37] But even a small lighter can burn a bridge
                [01:24.17] Even a small lighter can burn a bridge
                [01:26.04] I can feel the changes
                [01:27.87] I can feel the new people 'round me just wanna be famous
                [01:31.27] You can see that my city found me
                [01:33.08] Then put me on stages, to me that's amazin'
                [01:36.53] To you that's a quick check
                [01:37.93] With all disrespect, let me say this
                [01:41.08] I am a sinner who's probably gonna sin again
                [01:46.56] Lord, forgive me!
                [01:49.22] Lord, forgive me!
                [01:51.17] Things I don't understand
                [01:53.62] Sometimes I need to be alone
                [01:58.16] Bitch, don't kill my vibe!
                [02:00.00] Bitch, don't kill my vibe!
                [02:01.87] I can feel your energy from two planets away
                [02:05.03] I got my drink, I got my music
                [02:06.96] I would share it, but today I'm yelling
                [02:09.06] Bitch, don't kill my vibe!
                [02:10.71] Bitch, don't kill my vibe!
                [02:12.50] Bitch, don't kill my vibe!
                [02:14.43] Bitch, don't kill my vibe!
                [02:15.82] I'm tryna keep it alive
                [02:17.37] And not compromise the feeling we love
                [02:19.62] You're tryin' to keep it deprived
                [02:21.03] And only co-sign what radio does
                [02:23.24] And I'm lookin' right past ya
                [02:25.14] We live in a world, we live in a world on two different axles
                [02:28.59] You live in a world, you livin' behind the mirror
                [02:30.79] I know what you scared of
                [02:31.69] The feeling of feeling emotions inferior
                [02:33.96] This shit is vital, I know you had to
                [02:35.96] This shit is vital, I know you had to
                [02:37.63] Die in a pitiful vain, tell me a watch and a chain
                [02:40.24] Is way more believable, give me a feasible gain
                [02:42.54] Rather a seasonal name
                [02:43.92] I'll let the people know this is somethin' you can blame
                [02:46.17] On yourselves, you can remain stuck in a box
                [02:48.28] I'ma break out and then hide every lock
                [02:50.10] I'ma break out and then hide every lock
                [02:51.94] I can feel the changes
                [02:53.70] I can feel the new people 'round me just wanna be famous
                [02:57.07] You can see that my city found me
                [02:58.86] Then put me on stages, to me that's amazin'
                [03:02.47] To you that's a quick check
                [03:03.97] With all disrespect, let me say this
                [03:07.13] I am a sinner who's probably gonna sin again
                [03:12.60] Lord, forgive me!
                [03:15.43] Lord, forgive me!
                [03:17.10] Things I don't understand
                [03:19.42] Sometimes I need to be alone
                [03:24.23] Bitch, don't kill my vibe!
                [03:25.94] Bitch, don't kill my vibe!
                [03:27.84] I can feel your energy from two planets away
                [03:31.01] I got my drink, I got my music
                [03:32.96] I would share it, but today I'm yelling
                [03:35.08] Bitch, don't kill my vibe!
                [03:36.56] Bitch, don't kill my vibe!
                [03:38.49] Bitch, don't kill my vibe!
                [03:39.97] Bitch, don't kill my vibe!
                [03:42.15] Bitch, don't kill my vibe!
                [03:44.08] You ain't heard the Coast like this in a long time
                [03:47.04] Don't you see that long line?
                [03:49.02] And they waiting on Kendrick like the first and the fifteenth
                [03:52.92] Threes in the air, I can see you are in sync
                [03:56.58] Hide your feelings, hide your feelings
                [03:58.47] Now what you better do
                [03:59.84] I'll take your girlfriend and put that pussy on a pedestal
                [04:03.66] Bitch, don't kill my vibe!
                [04:05.35] Bitch, don't kill my vibe!
                [04:07.34] Walk out the door and they scream it's alive
                [04:10.70] My New Year's resolution is to stop all the pollution
                [04:14.06] Talk too motherfuckin' much, I got my drink, I got my music
                [04:17.61] I say bitch, don't kill my vibe!
                [04:19.68] Bitch, don't kill my vibe!
                [04:21.53] Bitch, don't kill my vibe!
                [04:23.38] Bitch, don't kill my vibe!
                [04:26.15] 
                [05:04.42] K-Dot, get in the car, nigga!
                [05:06.14] Come on, we finna roll out!
                [05:07.52] Nigga, I got a pack of blacks and a beat CD
                [05:09.41] Get yo' freestyles ready!
                [05:09.77]`,
  },
];

let currentSongIndex = 0;
let swiper;
let isShuffled = false;
let shuffledIndices = [];
let parsedLyrics = [];
// Add global variables for better scroll control
let lastActiveLyricIndex = -1;
let scrollAnimationId = null;
let manualScrollTimeout = null;
let autoScrollEnabled = true;

function initializeSwiper() {
  const swiperWrapper = document.querySelector('.swiper-wrapper');
  songs.forEach(song => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `<img src="${song.cover}" alt="${song.title}">`;
    swiperWrapper.appendChild(slide);
  });

  swiper = new Swiper('.swiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 150,
      modifier: 1,
      slideShadows: true,
    },
  });

  swiper.on('slideChange', () => {
    currentSongIndex = swiper.activeIndex;
    loadSong(currentSongIndex);
    playSong();
  });
}

function loadSong(index) {
  const song = songs[index];
  audioPlayer.src = song.source;
  songTitleEl.textContent = song.title;
  artistNameEl.textContent = song.artist;
  parsedLyrics = parseLyrics(song.lyrics);
  displayLyrics();
  updateDuration();
}

function parseLyrics(lyrics) {
  return lyrics
    .split('\n')
    .map(line => {
      const match = line.match(/\[(\d{2}):(\d{2})\.(\d{2})\](.*)/);
      if (match) {
        return {
          time:
            parseInt(match[1]) * 60 +
            parseInt(match[2]) +
            parseInt(match[3]) / 100,
          text: match[4].trim(),
        };
      }
      return null;
    })
    .filter(Boolean);
}

function displayLyrics() {
  lyricsContentEl.innerHTML = parsedLyrics
    .map(
      (line, index) =>
        `<div class="lyric" data-index="${index}" data-time="${line.time}">
            <span class="lyric-text">${line.text}</span>
        </div>`
    )
    .join('');

  // Reset scroll state when new lyrics are loaded
  lastActiveLyricIndex = -1;
  if (scrollAnimationId) {
    cancelAnimationFrame(scrollAnimationId);
    scrollAnimationId = null;
  }
}

function playSong() {
  audioPlayer.play();
  playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
  requestAnimationFrame(updateProgress);
}

function pauseSong() {
  audioPlayer.pause();
  playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
}

function nextSong() {
  currentSongIndex = getNextSongIndex();
  swiper.slideTo(currentSongIndex);
  loadSong(currentSongIndex);
  playSong();
}

function prevSong() {
  currentSongIndex = getPrevSongIndex();
  swiper.slideTo(currentSongIndex);
  loadSong(currentSongIndex);
  playSong();
}

function updateProgress() {
  const { duration, currentTime } = audioPlayer;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;
  currentTimeEl.textContent = formatTime(currentTime);
  updateLyrics(currentTime);
  if (!audioPlayer.paused) {
    requestAnimationFrame(updateProgress);
  }
}

function updateLyrics(currentTime) {
  const activeIndex = parsedLyrics.findIndex(
    (line, index) =>
      currentTime >= line.time &&
      (index === parsedLyrics.length - 1 ||
        currentTime < parsedLyrics[index + 1].time)
  );

  if (activeIndex !== -1 && activeIndex !== lastActiveLyricIndex) {
    const lyrics = lyricsContentEl.querySelectorAll('.lyric');
    if (lyrics.length === 0) return; // Safety check

    // Remove 'active' class from the last active lyric if it exists and is different
    if (lastActiveLyricIndex !== -1 && lyrics[lastActiveLyricIndex]) {
      lyrics[lastActiveLyricIndex].classList.remove('active');
    }

    const activeLyric = lyrics[activeIndex];
    // Add 'active' class to the current lyric if it's not already active
    if (!activeLyric.classList.contains('active')) {
      activeLyric.classList.add('active');
    }

    // Update the last active lyric index
    lastActiveLyricIndex = activeIndex;

    // Immediate auto-scroll for better responsiveness
    if (autoScrollEnabled) {
      scrollToActiveLyric(activeLyric, activeIndex);
    }
  } else if (lastActiveLyricIndex !== -1 && activeIndex === -1) {
    // If no lyric is active (e.g., before the first timestamp), remove active class
    const lyrics = lyricsContentEl.querySelectorAll('.lyric');
    if (lyrics[lastActiveLyricIndex]) {
      lyrics[lastActiveLyricIndex].classList.remove('active');
    }
    lastActiveLyricIndex = -1;
  }
}

function scrollToActiveLyric(activeLyric, activeIndex) {
  if (!activeLyric) return;

  // The scrollable container is .lyrics-section
  const scrollContainer = lyricsSection;

  // Calculate the ideal scroll position to center the active lyric
  const containerHeight = scrollContainer.clientHeight;
  const lyricTop = activeLyric.offsetTop;
  const lyricHeight = activeLyric.offsetHeight;

  // Calculate the ideal scroll position to center the lyric
  const idealScrollTop = lyricTop - containerHeight / 2 + lyricHeight / 2;

  // Get current scroll position
  const currentScrollTop = scrollContainer.scrollTop;
  const scrollDifference = Math.abs(idealScrollTop - currentScrollTop);

  // Only scroll if the difference is significant enough (reduced threshold for more responsive scrolling)
  if (scrollDifference > 2) {
    // Cancel any existing scroll animation for immediate response
    if (scrollAnimationId) {
      cancelAnimationFrame(scrollAnimationId);
      scrollAnimationId = null;
    }

    // Use faster, more responsive scrolling
    smoothScrollTo(scrollContainer, idealScrollTop, 150, () => {
      // Animation complete
    });
  }
}

function smoothScrollTo(element, targetScrollTop, duration, callback) {
  const startScrollTop = element.scrollTop;
  const distance = targetScrollTop - startScrollTop;
  const startTime = performance.now();

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutQuart(progress);

    element.scrollTop = startScrollTop + distance * easedProgress;

    if (progress < 1) {
      scrollAnimationId = requestAnimationFrame(animate);
    } else {
      scrollAnimationId = null;
      if (callback) callback();
    }
  }

  scrollAnimationId = requestAnimationFrame(animate);
}

// Enhanced function to handle manual scroll interruption
function handleManualScroll() {
  // Clear any existing timeout
  if (manualScrollTimeout) {
    clearTimeout(manualScrollTimeout);
  }

  // If user manually scrolls, pause auto-scroll temporarily
  autoScrollEnabled = false;

  if (scrollAnimationId) {
    cancelAnimationFrame(scrollAnimationId);
    scrollAnimationId = null;
  }

  // Add visual feedback
  lyricsSection.classList.add('manual-scroll');

  // Resume auto-scroll after a shorter delay for better responsiveness
  manualScrollTimeout = setTimeout(() => {
    autoScrollEnabled = true;
    lyricsSection.classList.remove('manual-scroll');

    // Re-center to current active lyric if one exists
    if (lastActiveLyricIndex !== -1) {
      const lyrics = lyricsContentEl.querySelectorAll('.lyric');
      const activeLyric = lyrics[lastActiveLyricIndex];
      if (activeLyric && activeLyric.classList.contains('active')) {
        scrollToActiveLyric(activeLyric, lastActiveLyricIndex);
      }
    }
  }, 2000); // Reduced delay for better responsiveness
}

// Enhanced function to jump to specific lyric when clicked
function handleLyricClick(event) {
  const lyricElement = event.target.closest('.lyric');
  if (!lyricElement) return;

  const index = parseInt(lyricElement.dataset.index);
  const time = parseFloat(lyricElement.dataset.time);

  if (!isNaN(time)) {
    // Clear manual scroll timeout to immediately re-enable auto-scroll
    if (manualScrollTimeout) {
      clearTimeout(manualScrollTimeout);
      manualScrollTimeout = null;
    }

    autoScrollEnabled = true;
    lyricsSection.classList.remove('manual-scroll');

    audioPlayer.currentTime = time;

    // Update the active lyric immediately
    const lyrics = lyricsContentEl.querySelectorAll('.lyric');
    if (lastActiveLyricIndex !== -1 && lyrics[lastActiveLyricIndex]) {
      lyrics[lastActiveLyricIndex].classList.remove('active');
    }

    lyricElement.classList.add('active');
    lastActiveLyricIndex = index;

    // Scroll to the clicked lyric with immediate centering
    setTimeout(() => {
      scrollToActiveLyric(lyricElement, index);
    }, 50);
  }
}

function updateDuration() {
  audioPlayer.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audioPlayer.duration);
  });
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function setProgress(e) {
  const width = progressBar.clientWidth;
  const clickX = e.offsetX;
  const duration = audioPlayer.duration;
  audioPlayer.currentTime = (clickX / width) * duration;
}

function toggleLyrics() {
  const lyricsSection = document.querySelector('.lyrics-section');

  if (lyricsSection.classList.contains('active')) {
    lyricsSection.classList.remove('active');
    lyricsButton.innerHTML = '<i class="fas fa-align-center"></i>';
  } else {
    lyricsSection.classList.add('active');
    lyricsButton.innerHTML = '<i class="fas fa-times"></i>';
  }
}

function toggleShuffle() {
  isShuffled = !isShuffled;
  shuffleButton.classList.toggle('active', isShuffled);

  if (isShuffled) {
    shuffledIndices = [...Array(songs.length).keys()];
    for (let i = shuffledIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledIndices[i], shuffledIndices[j]] = [
        shuffledIndices[j],
        shuffledIndices[i],
      ];
    }
  }
}

function getNextSongIndex() {
  if (isShuffled) {
    const currentShuffleIndex = shuffledIndices.indexOf(currentSongIndex);
    return shuffledIndices[(currentShuffleIndex + 1) % songs.length];
  } else {
    return (currentSongIndex + 1) % songs.length;
  }
}

function getPrevSongIndex() {
  if (isShuffled) {
    const currentShuffleIndex = shuffledIndices.indexOf(currentSongIndex);
    return shuffledIndices[
      (currentShuffleIndex - 1 + songs.length) % songs.length
    ];
  } else {
    return (currentSongIndex - 1 + songs.length) % songs.length;
  }
}

// Event Listeners
playPauseBtn.addEventListener('click', () =>
  audioPlayer.paused ? playSong() : pauseSong()
);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('ended', nextSong);
progressBar.addEventListener('click', setProgress);
lyricsButton.addEventListener('click', toggleLyrics);
shuffleButton.addEventListener('click', toggleShuffle);

// Enhanced event listeners with better scroll handling
document.addEventListener('DOMContentLoaded', () => {
  initializeSwiper();
  loadSong(currentSongIndex);

  // Center the player initially
  const playerLyricsWrapper = document.querySelector('.player-lyrics-wrapper');
  playerLyricsWrapper.style.justifyContent = 'center';

  // Add event listeners for manual scroll and lyric clicks with throttling
  let scrollTimeout;
  lyricsSection.addEventListener(
    'scroll',
    () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleManualScroll, 100);
    },
    { passive: true }
  );

  lyricsContentEl.addEventListener('click', handleLyricClick);

  // Add keyboard navigation for lyrics with improved handling
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const lyrics = lyricsContentEl.querySelectorAll('.lyric');
      const currentActive = lyricsContentEl.querySelector('.lyric.active');

      if (currentActive) {
        const currentIndex = parseInt(currentActive.dataset.index);
        let newIndex;

        if (event.key === 'ArrowUp') {
          newIndex = Math.max(0, currentIndex - 1);
        } else {
          newIndex = Math.min(lyrics.length - 1, currentIndex + 1);
        }

        const newTime = parseFloat(lyrics[newIndex].dataset.time);
        if (!isNaN(newTime)) {
          // Re-enable auto-scroll when using keyboard navigation
          autoScrollEnabled = true;
          lyricsSection.classList.remove('manual-scroll');

          audioPlayer.currentTime = newTime;
        }
      }
    }
  });

  // Add touch event handling for mobile devices
  let touchStartY = 0;
  let touchEndY = 0;

  lyricsSection.addEventListener(
    'touchstart',
    e => {
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  lyricsSection.addEventListener(
    'touchend',
    e => {
      touchEndY = e.changedTouches[0].clientY;
      const touchDiff = Math.abs(touchStartY - touchEndY);

      // If significant touch movement, treat as manual scroll
      if (touchDiff > 10) {
        handleManualScroll();
      }
    },
    { passive: true }
  );
});
