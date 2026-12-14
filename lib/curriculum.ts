// ---------------------------------------------------------------------------
// The whole curriculum lives here. Add a course or lesson by editing this file;
// pages, progress tracking and the library pick it up automatically.
// Every YouTube ID below was checked against its source (ethereum.org's video
// library, the creator's own pages, or the course repo) in December 2026.
// ---------------------------------------------------------------------------

export type ResourceKind = 'video' | 'docs' | 'course' | 'tool' | 'book' | 'practice' | 'paper' | 'channel';

export type Video = { id: string; title: string; creator: string };

export type LinkResource = { title: string; url: string; kind: ResourceKind; note?: string };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  takeaways: string[];
  videos: Video[];
  links: LinkResource[];
  practice?: string;
};

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export type Course = {
  slug: string;
  number: string;
  title: string;
  level: Level;
  tagline: string;
  description: string;
  glyph: 'chain' | 'key' | 'cube' | 'code' | 'swap' | 'layers' | 'shield';
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    slug: 'foundations',
    number: '01',
    title: 'Blockchain Foundations',
    level: 'Beginner',
    tagline: 'What a blockchain is, and why anyone would want one.',
    description:
      'Start from absolute zero. Blocks, hashes, chains, mining and the peer-to-peer network that keeps everyone honest, explained visually before any code.',
    glyph: 'chain',
    lessons: [
      {
        slug: 'what-is-a-blockchain',
        title: 'What is a blockchain?',
        summary:
          'A short, clear overview of how blocks link together with hashes, why that makes past data hard to change, and how a distributed network agrees on one history.',
        takeaways: [
          'Each block stores data, its own hash and the hash of the previous block',
          'Changing an old block breaks every block after it',
          'Proof of work makes rewriting history slow and expensive',
          'A peer-to-peer network keeps many copies and rejects tampered ones',
        ],
        videos: [{ id: 'SSo_EIwHSd4', title: 'How does a blockchain work', creator: 'Simply Explained' }],
        links: [
          { title: 'Intro to Ethereum (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/intro-to-ethereum/', kind: 'docs' },
          { title: 'Cyfrin Updraft: Blockchain Basics', url: 'https://updraft.cyfrin.io/courses/blockchain-basics', kind: 'course', note: 'Free structured course with certification' },
        ],
      },
      {
        slug: 'visual-demo',
        title: 'Blockchain 101: a visual demo',
        summary:
          'Anders Brownworth walks through SHA-256 hashing, blocks, mining, distributed copies and tokens in a live browser demo you can play with yourself.',
        takeaways: [
          'A hash is a fingerprint of data: same input, same output',
          'Mining means searching for a nonce that makes the hash meet a target',
          'Peers compare chains to spot a tampered copy',
          'Coinbase transactions are how new coins enter the system',
        ],
        videos: [{ id: '_160oMzblY8', title: 'Blockchain 101: a visual demo', creator: 'Anders Brownworth' }],
        links: [{ title: 'Interactive blockchain demo', url: 'https://andersbrownworth.com/blockchain/', kind: 'tool', note: 'The exact demo used in the video' }],
        practice: 'Open the demo, mine a block, then edit the data in block 2 and watch every later block turn red. Re-mine them one by one.',
      },
      {
        slug: 'how-bitcoin-works',
        title: 'How Bitcoin actually works',
        summary:
          'Grant Sanderson (3Blue1Brown) reinvents Bitcoin from scratch: a shared ledger, digital signatures, decentralisation, proof of work and why the longest chain wins.',
        takeaways: [
          'The ledger is the currency',
          'Digital signatures prove who approved a transaction',
          'Proof of work is hard to produce but trivial to verify',
          'Block rewards and fees pay miners to stay honest',
        ],
        videos: [{ id: 'bBC-nXj3Ng4', title: 'But how does bitcoin actually work?', creator: '3Blue1Brown' }],
        links: [
          { title: 'Bitcoin whitepaper', url: 'https://bitcoin.org/bitcoin.pdf', kind: 'paper', note: 'Satoshi Nakamoto, 9 pages' },
          { title: 'Written version of the 3Blue1Brown lesson', url: 'https://www.3blue1brown.com/lessons/bitcoin', kind: 'docs' },
          { title: 'Mastering Bitcoin (free book)', url: 'https://github.com/bitcoinbook/bitcoinbook', kind: 'book' },
        ],
      },
      {
        slug: 'consensus',
        title: 'Consensus mechanisms',
        summary:
          'How thousands of strangers agree on one version of the truth: proof of work, proof of stake and proof of authority compared.',
        takeaways: [
          'Consensus decides who adds the next block',
          'Proof of work spends energy; proof of stake puts capital at risk',
          'Proof of authority trades decentralisation for speed',
          'Ethereum moved from proof of work to proof of stake in 2022',
        ],
        videos: [
          { id: 'ojxfbN78WFQ', title: 'Understanding blockchain consensus mechanisms', creator: 'Tech in Asia' },
          { id: '3EUAcxhuoU4', title: 'What is proof of work?', creator: 'Binance Academy' },
        ],
        links: [{ title: 'Consensus mechanisms (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/consensus-mechanisms/', kind: 'docs' }],
      },
    ],
  },
  {
    slug: 'cryptography',
    number: '02',
    title: 'Cryptography Essentials',
    level: 'Beginner',
    tagline: 'Hashes, keys and signatures: the maths that replaces trust.',
    description:
      'Austin Griffith’s ETH.BUILD series builds each primitive visually, block by block, so you see exactly what a hash, a key pair and a signed transaction are.',
    glyph: 'key',
    lessons: [
      {
        slug: 'hash-functions',
        title: 'Hash functions',
        summary: 'What makes a cryptographic hash useful: deterministic, fixed length, one-way, and the basis of Merkle trees.',
        takeaways: ['Same input always gives the same hash', 'You cannot reverse a hash back into its input', 'Tiny input changes produce totally different hashes', 'Merkle trees summarise many items in one hash'],
        videos: [{ id: 'QJ010l-pBpE', title: 'Hash function — ETH.BUILD', creator: 'Austin Griffith' }],
        links: [
          { title: 'ETH.BUILD sandbox', url: 'https://eth.build', kind: 'tool', note: 'Drag-and-drop the same blocks from the video' },
          { title: 'SHA-256 hash playground', url: 'https://andersbrownworth.com/blockchain/hash', kind: 'tool' },
        ],
      },
      {
        slug: 'key-pairs',
        title: 'Key pairs & signatures',
        summary: 'Generate a private key, derive a public address, sign a message and recover who signed it.',
        takeaways: ['Your private key never leaves your wallet', 'Your address is derived from your public key', 'A signature proves a message came from a key holder', 'Anyone can verify; only you can sign'],
        videos: [{ id: '9LtBDy67Tho', title: 'Key pair — ETH.BUILD', creator: 'Austin Griffith' }],
        links: [{ title: 'Ethereum accounts (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/accounts/', kind: 'docs' }],
      },
      {
        slug: 'transactions',
        title: 'Transactions',
        summary: 'How an Ethereum transaction is built, signed, broadcast and finally included in a block.',
        takeaways: ['A transaction is a signed instruction from an account', 'Nonces stop the same transaction being replayed', 'Gas pays validators for computation', 'Block explorers let you inspect any transaction'],
        videos: [{ id: 'er-0ihqFQB0', title: 'Transactions — ETH.BUILD', creator: 'Austin Griffith' }],
        links: [
          { title: 'Transactions (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/transactions/', kind: 'docs' },
          { title: 'Etherscan block explorer', url: 'https://etherscan.io', kind: 'tool' },
        ],
      },
      {
        slug: 'mining-the-chain',
        title: 'Putting it together: the chain',
        summary: 'Combine hashes, keys and transactions into blocks, then see how difficulty, rewards and immutability fall out.',
        takeaways: ['Blocks bundle transactions plus the previous block’s hash', 'Difficulty controls how fast blocks appear', 'Rewards create the incentive to secure the chain'],
        videos: [{ id: 'zcX7OJ-L8XQ', title: 'Blockchain — ETH.BUILD', creator: 'Austin Griffith' }],
        links: [{ title: 'Blocks (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/blocks/', kind: 'docs' }],
      },
    ],
  },
  {
    slug: 'ethereum',
    number: '03',
    title: 'Ethereum & Smart Contracts',
    level: 'Beginner',
    tagline: 'From a ledger of coins to a world computer.',
    description:
      'Ethereum adds programmable money. Learn what smart contracts are, how dapps differ from normal apps and what the EVM actually executes.',
    glyph: 'cube',
    lessons: [
      {
        slug: 'ethereum-in-30-minutes',
        title: 'Ethereum in 30 minutes',
        summary: 'Vitalik Buterin’s own overview: the decentralised world computer, proof of stake, layer 2s and where Ethereum is heading.',
        takeaways: ['Ethereum is a shared computer anyone can program', 'Proof of stake secures the network today', 'Layer 2s handle most everyday activity', 'Client diversity keeps the network resilient'],
        videos: [{ id: 'ei3tDRMjw6k', title: 'Ethereum in 30 minutes', creator: 'Vitalik Buterin' }],
        links: [
          { title: 'Ethereum whitepaper', url: 'https://ethereum.org/en/whitepaper/', kind: 'paper' },
          { title: 'Mastering Ethereum (free book)', url: 'https://github.com/ethereumbook/ethereumbook', kind: 'book' },
        ],
      },
      {
        slug: 'smart-contracts',
        title: 'Smart contracts',
        summary: 'Programs that hold and move value by themselves. What they can do, what they can’t, and the “code is law” debate.',
        takeaways: ['A smart contract is code deployed at an address', 'Anyone can call it; nobody can secretly change it', 'Bugs are permanent once deployed', 'Oracles bring outside data on-chain'],
        videos: [{ id: 'pWGLtjG-F5c', title: 'Code is law? Smart contracts explained', creator: 'Finematics' }],
        links: [{ title: 'Smart contracts (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/smart-contracts/', kind: 'docs' }],
      },
      {
        slug: 'dapps',
        title: 'What is a dapp?',
        summary: 'Decentralised applications: a normal-looking front end talking to contracts instead of a company server.',
        takeaways: ['Front end + smart contracts + a wallet', 'Users sign actions with their own keys', 'No single company can switch it off'],
        videos: [{ id: 'F50OrwV6Uk8', title: 'What is a Dapp?', creator: 'district0x' }],
        links: [
          { title: 'Dapps (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/dapps/', kind: 'docs' },
          { title: 'MetaMask wallet', url: 'https://metamask.io', kind: 'tool' },
        ],
      },
      {
        slug: 'evm-and-gas',
        title: 'The EVM & gas',
        summary: 'A reading lesson: how the Ethereum Virtual Machine runs bytecode step by step and why every step costs gas.',
        takeaways: ['Solidity compiles to EVM bytecode', 'Each opcode has a gas cost', 'Gas limits stop infinite loops', 'Storage writes are the most expensive operations'],
        videos: [],
        links: [
          { title: 'The EVM (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/evm/', kind: 'docs' },
          { title: 'Gas and fees (ethereum.org docs)', url: 'https://ethereum.org/en/developers/docs/gas/', kind: 'docs' },
          { title: 'evm.codes opcode reference & playground', url: 'https://www.evm.codes', kind: 'tool' },
        ],
      },
    ],
  },
  {
    slug: 'solidity',
    number: '04',
    title: 'Solidity & Foundry',
    level: 'Intermediate',
    tagline: 'Write, test and deploy your own contracts.',
    description:
      'Patrick Collins’ free full course (the one behind Cyfrin Updraft), split into its three YouTube parts, plus the best places to practise.',
    glyph: 'code',
    lessons: [
      {
        slug: 'first-contracts',
        title: 'Your first contracts (sections 0–6)',
        summary: 'Blockchain basics recap, then Solidity in Remix: types, functions, arrays, mappings, deploying SimpleStorage and a FundMe contract.',
        takeaways: ['Write and deploy contracts in the browser with Remix', 'Solidity types, functions, structs and mappings', 'Sending ETH and using Chainlink price feeds', 'Testnets and faucets'],
        videos: [{ id: 'umepbfKp5rI', title: 'Learn Solidity, Blockchain Development & Smart Contracts — Full Course (0–6)', creator: 'Patrick Collins' }],
        links: [
          { title: 'Remix IDE', url: 'https://remix.ethereum.org', kind: 'tool' },
          { title: 'Course GitHub repo (code & timestamps)', url: 'https://github.com/Cyfrin/foundry-full-course-cu', kind: 'course' },
          { title: 'Solidity documentation', url: 'https://docs.soliditylang.org', kind: 'docs' },
        ],
      },
      {
        slug: 'foundry',
        title: 'Foundry projects (sections 7–11)',
        summary: 'Move from the browser to a real toolchain: Foundry tests, scripts, deployments, and building larger projects.',
        takeaways: ['forge build / test / script', 'Writing unit and fork tests in Solidity', 'Deploy scripts and verifying contracts', 'Reading other people’s code'],
        videos: [{ id: 'sas02qSFZ74', title: 'Learn Solidity, Blockchain Development & Smart Contracts — Full Course (7–11)', creator: 'Patrick Collins' }],
        links: [
          { title: 'The Foundry Book', url: 'https://book.getfoundry.sh', kind: 'docs' },
          { title: 'Sepolia testnet faucet (Google Cloud)', url: 'https://cloud.google.com/application/web3/faucet/ethereum/sepolia', kind: 'tool' },
        ],
      },
      {
        slug: 'advanced-foundry',
        title: 'Advanced contracts (sections 12–15)',
        summary: 'Bigger builds in the final part of the course, tying together tokens, testing patterns and production habits.',
        takeaways: ['Use audited building blocks instead of rolling your own', 'Test like an attacker', 'Keep contracts small and composable'],
        videos: [{ id: 'wUjYK5gwNZs', title: 'Learn Solidity, Blockchain Development & Smart Contracts — Full Course (12–15)', creator: 'Patrick Collins' }],
        links: [
          { title: 'OpenZeppelin Contracts docs', url: 'https://docs.openzeppelin.com/contracts', kind: 'docs' },
          { title: 'All Cyfrin Updraft courses', url: 'https://updraft.cyfrin.io/courses', kind: 'course' },
        ],
      },
      {
        slug: 'practice',
        title: 'Practice grounds',
        summary: 'A reading-and-doing lesson. Short examples, a gamified course and build challenges to lock in what you watched.',
        takeaways: ['Read one Solidity by Example page a day', 'Finish the CryptoZombies lessons', 'Ship at least one Speedrun Ethereum challenge'],
        videos: [],
        links: [
          { title: 'Solidity by Example', url: 'https://solidity-by-example.org', kind: 'practice' },
          { title: 'CryptoZombies', url: 'https://cryptozombies.io', kind: 'practice' },
          { title: 'Speedrun Ethereum', url: 'https://speedrunethereum.com', kind: 'practice' },
        ],
        practice: 'Pick one challenge on Speedrun Ethereum and deploy it to a testnet. Paste your contract address into your notes.',
      },
    ],
  },
  {
    slug: 'defi',
    number: '05',
    title: 'DeFi & NFTs',
    level: 'Intermediate',
    tagline: 'Lending, trading and ownership without a middleman.',
    description:
      'What decentralised finance is, how it grew, and how token standards like ERC-20 and ERC-721 make money and collectibles programmable.',
    glyph: 'swap',
    lessons: [
      {
        slug: 'what-is-defi',
        title: 'DeFi: the future of finance?',
        summary: 'How DeFi compares to the traditional system, what problems it solves and where it still falls short.',
        takeaways: ['Open, permissionless financial services', 'Lending, exchanges and stablecoins as building blocks', 'Composability: protocols plug into each other', 'Risks: bugs, oracles and volatility'],
        videos: [{ id: 'H-O3r2YMWJ4', title: 'DeFi: the future of finance explained', creator: 'Finematics' }],
        links: [
          { title: 'DeFi (ethereum.org)', url: 'https://ethereum.org/en/defi/', kind: 'docs' },
          { title: 'DefiLlama dashboard', url: 'https://defillama.com', kind: 'tool' },
        ],
      },
      {
        slug: 'defi-history',
        title: 'A short history of DeFi',
        summary: 'From the earliest Ethereum experiments to the DeFi summer of 2020: the protocols and milestones that shaped the space.',
        takeaways: ['MakerDAO and the first stablecoin experiments', 'Uniswap and automated market makers', 'Yield farming and governance tokens'],
        videos: [{ id: 'qFBYB4W2tqU', title: 'DeFi: from inception to 2021 and beyond', creator: 'Finematics' }],
        links: [{ title: 'Uniswap docs', url: 'https://docs.uniswap.org', kind: 'docs' }],
      },
      {
        slug: 'nfts',
        title: 'NFTs & token standards',
        summary: 'How NFTs work on Ethereum, the standards behind them and how they are used as collateral in DeFi.',
        takeaways: ['ERC-20: interchangeable tokens', 'ERC-721: unique tokens', 'Metadata usually lives off-chain', 'NFTs can be used as loan collateral'],
        videos: [{ id: 'Xdkkux6OxfM', title: 'What are NFTs and how can they be used in DeFi?', creator: 'Finematics' }],
        links: [
          { title: 'ERC-20 token standard', url: 'https://eips.ethereum.org/EIPS/eip-20', kind: 'paper' },
          { title: 'ERC-721 NFT standard', url: 'https://eips.ethereum.org/EIPS/eip-721', kind: 'paper' },
        ],
      },
    ],
  },
  {
    slug: 'scaling',
    number: '06',
    title: 'Scaling: L2s, Rollups & ZK',
    level: 'Advanced',
    tagline: 'How Ethereum handles millions of users.',
    description:
      'Layer 2 networks, optimistic and zero-knowledge rollups, blobs from EIP-4844, the intuition behind ZK proofs, and restaking.',
    glyph: 'layers',
    lessons: [
      {
        slug: 'layer-2',
        title: 'Layer 2 scaling explained',
        summary: 'Channels, Plasma, sidechains and rollups compared, and why rollups won.',
        takeaways: ['Layer 1 is secure but expensive', 'Layer 2s execute off-chain and settle on-chain', 'Rollups inherit Ethereum’s security'],
        videos: [{ id: 'BgCgauWVTs0', title: 'Ethereum layer 2 scaling explained', creator: 'Finematics' }],
        links: [
          { title: 'Layer 2 (ethereum.org)', url: 'https://ethereum.org/en/layer-2/', kind: 'docs' },
          { title: 'L2BEAT: compare live L2s', url: 'https://l2beat.com', kind: 'tool' },
        ],
      },
      {
        slug: 'rollups',
        title: 'Optimistic vs ZK rollups',
        summary: 'Fraud proofs versus validity proofs: how Arbitrum and Optimism differ from ZK rollups.',
        takeaways: ['Optimistic rollups assume validity and allow challenges', 'ZK rollups prove every batch mathematically', 'Withdrawal times differ because of this'],
        videos: [{ id: '7pWxCklcNsU', title: 'Rollups: the ultimate Ethereum scaling strategy?', creator: 'Finematics' }],
        links: [],
      },
      {
        slug: 'eip-4844',
        title: 'Blobs & EIP-4844',
        summary: 'Proto-danksharding added cheap “blob” space for rollup data and cut L2 fees dramatically.',
        takeaways: ['Blobs are temporary data attached to blocks', 'Rollups post data to blobs instead of calldata', 'This is a step toward full danksharding'],
        videos: [{ id: 'HT9PHWloIiU', title: 'Unlocking Ethereum’s scaling: EIP-4844 explained', creator: 'Finematics' }],
        links: [{ title: 'EIP-4844 specification', url: 'https://eips.ethereum.org/EIPS/eip-4844', kind: 'paper' }],
      },
      {
        slug: 'zero-knowledge',
        title: 'Zero-knowledge proofs',
        summary: 'Prove you know something without revealing it, explained at five levels from child to expert.',
        takeaways: ['Completeness, soundness, zero-knowledge', 'Interactive vs non-interactive proofs', 'Why ZK matters for privacy and scaling'],
        videos: [{ id: 'fOGdb1CTu5c', title: 'Zero-knowledge proofs explained in 5 levels of difficulty', creator: 'WIRED · Amit Sahai' }],
        links: [],
      },
      {
        slug: 'restaking',
        title: 'Staking & restaking',
        summary: 'Solo vs delegated staking, liquid staking tokens, restaking and how slashing risk stacks up.',
        takeaways: ['Validators stake ETH to secure the chain', 'Liquid staking tokens represent staked ETH', 'Restaking reuses stake to secure other services, adding risk'],
        videos: [{ id: 'rOJo7VwPh7I', title: 'Explanation of restaking', creator: 'Mike Neuder' }],
        links: [{ title: 'Staking (ethereum.org)', url: 'https://ethereum.org/en/staking/', kind: 'docs' }],
      },
    ],
  },
  {
    slug: 'security',
    number: '07',
    title: 'Smart Contract Security',
    level: 'Advanced',
    tagline: 'Think like an attacker before someone else does.',
    description:
      'Learn from the most famous hack in Ethereum’s history, then work through a full free auditing course and hands-on hacking wargames.',
    glyph: 'shield',
    lessons: [
      {
        slug: 'dao-hack',
        title: 'The DAO hack',
        summary: 'The 2016 re-entrancy exploit that drained The DAO and split Ethereum into ETH and Ethereum Classic.',
        takeaways: ['Re-entrancy: calling out before updating state', 'Why “checks-effects-interactions” exists', 'How a hard fork created Ethereum Classic'],
        videos: [{ id: 'rNeLuBOVe8A', title: 'The DAO hack: story of Ethereum Classic', creator: 'Junion' }],
        links: [],
      },
      {
        slug: 'auditing-course',
        title: 'Security & auditing course',
        summary: 'A reading-and-doing lesson. Cyfrin’s free security course walks through several real audits, fuzzing and invariant testing.',
        takeaways: ['Audit process from scoping to report', 'Fuzz and invariant testing with Foundry', 'Reading real audit findings'],
        videos: [],
        links: [
          { title: 'Cyfrin Updraft: Smart Contract Security', url: 'https://updraft.cyfrin.io/courses/security', kind: 'course' },
          { title: 'Security course GitHub repo', url: 'https://github.com/Cyfrin/security-and-auditing-full-course-s23', kind: 'course' },
          { title: 'Solodit: searchable audit findings', url: 'https://solodit.cyfrin.io', kind: 'tool' },
        ],
      },
      {
        slug: 'wargames',
        title: 'Hacking wargames',
        summary: 'Break deliberately vulnerable contracts to learn the attack patterns for real.',
        takeaways: ['Ethernaut levels teach one bug class each', 'Damn Vulnerable DeFi covers DeFi-specific attacks', 'Write up every solve in your notes'],
        videos: [],
        links: [
          { title: 'Ethernaut by OpenZeppelin', url: 'https://ethernaut.openzeppelin.com', kind: 'practice' },
          { title: 'Damn Vulnerable DeFi', url: 'https://www.damnvulnerabledefi.xyz', kind: 'practice' },
        ],
        practice: 'Solve the first three Ethernaut levels and write down, in your own words, what the bug was in each one.',
      },
    ],
  },
];

// Extra resources shown only in the Library.
export const extraResources: LinkResource[] = [
  { title: 'Patrick Collins', url: 'https://www.youtube.com/@PatrickAlphaC', kind: 'channel', note: 'Solidity, Foundry and security' },
  { title: 'Finematics', url: 'https://www.youtube.com/@Finematics', kind: 'channel', note: 'Animated DeFi and Ethereum explainers' },
  { title: 'Smart Contract Programmer', url: 'https://www.youtube.com/@smartcontractprogrammer', kind: 'channel', note: 'Short, code-first Solidity videos' },
  { title: 'Whiteboard Crypto', url: 'https://www.youtube.com/@WhiteboardCrypto', kind: 'channel', note: 'Beginner-friendly concept videos' },
  { title: '3Blue1Brown', url: 'https://www.youtube.com/@3blue1brown', kind: 'channel', note: 'Maths intuition, including the Bitcoin video' },
  { title: 'ethereum.org video library', url: 'https://ethereum.org/videos/', kind: 'video', note: '60+ curated videos with transcripts' },
  { title: 'viem (TypeScript Ethereum library)', url: 'https://viem.sh', kind: 'docs' },
  { title: 'wagmi (React hooks for Ethereum)', url: 'https://wagmi.sh', kind: 'docs' },
  { title: 'Ethereum developer docs', url: 'https://ethereum.org/en/developers/docs/', kind: 'docs' },
];

// ---------- helpers ----------------------------------------------------------

export const totalLessons = courses.reduce((n, c) => n + c.lessons.length, 0);

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function getLesson(courseSlug: string, lessonSlug: string) {
  const course = getCourse(courseSlug);
  if (!course) return undefined;
  const index = course.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return undefined;
  return {
    course,
    lesson: course.lessons[index],
    index,
    prev: course.lessons[index - 1],
    next: course.lessons[index + 1],
  };
}

export const progressKey = (courseSlug: string, lessonSlug: string) => `${courseSlug}/${lessonSlug}`;

export type LibraryItem = LinkResource & { id: string; courseSlug?: string; courseTitle?: string; lessonTitle?: string; videoId?: string };

/** Every video and link in the curriculum plus the extras, de-duplicated by URL. */
export function getLibrary(): LibraryItem[] {
  const seen = new Set<string>();
  const items: LibraryItem[] = [];
  const add = (item: LibraryItem) => {
    if (seen.has(item.id)) return;
    seen.add(item.id);
    items.push(item);
  };
  for (const course of courses) {
    for (const lesson of course.lessons) {
      for (const v of lesson.videos) {
        add({
          id: `yt:${v.id}`,
          title: v.title,
          url: `https://www.youtube.com/watch?v=${v.id}`,
          kind: 'video',
          note: v.creator,
          videoId: v.id,
          courseSlug: course.slug,
          courseTitle: course.title,
          lessonTitle: lesson.title,
        });
      }
      for (const link of lesson.links) {
        add({ ...link, id: link.url, courseSlug: course.slug, courseTitle: course.title, lessonTitle: lesson.title });
      }
    }
  }
  extraResources.forEach((r) => add({ ...r, id: r.url }));
  return items;
}
