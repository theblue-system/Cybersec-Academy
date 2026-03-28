export const SLIDES = {
  attackDefend: [
    {
      id: 0,
      title: "What is Cyber Attack?",
      icon: "⚔️",
      color: "#ef4444",
      content:
        "A cyber attack is a deliberate exploitation of computer systems, networks or technology-dependent enterprises. Attackers use malicious code to alter computer code, logic or data, resulting in disruptive consequences.",
      visual: "attack",
      points: [
        "Unauthorized system access",
        "Data theft & exfiltration",
        "Service disruption (DoS/DDoS)",
        "Malware injection",
      ],
    },
    {
      id: 1,
      title: "SQL Injection",
      icon: "💉",
      color: "#f97316",
      content:
        "SQL Injection allows attackers to interfere with database queries. By injecting malicious SQL code into input fields, attackers can read, modify, or delete database contents.",
      visual: "sql",
      code: `-- Malicious input:\n' OR '1'='1\n\n-- Resulting query:\nSELECT * FROM users\nWHERE user='' OR '1'='1'\nAND pass='' OR '1'='1';`,
      points: [
        "Classic: ' OR 1=1 --",
        "Blind SQL Injection",
        "Time-based attacks",
        "Out-of-band extraction",
      ],
    },
    {
      id: 2,
      title: "Defense Strategies",
      icon: "🛡️",
      color: "#3b82f6",
      content:
        "Cyber defense involves protecting systems through multiple security layers. A robust defense strategy combines technical controls, monitoring, and incident response procedures.",
      visual: "defense",
      points: [
        "Firewalls & IDS/IPS",
        "Input validation & sanitization",
        "Least privilege principle",
        "Regular security audits",
      ],
    },
    {
      id: 3,
      title: "Man-in-the-Middle",
      icon: "🕵️",
      color: "#a855f7",
      content:
        "MITM attacks occur when an attacker secretly intercepts and relays messages between two parties. The victims believe they are communicating directly with each other.",
      visual: "mitm",
      points: [
        "ARP Spoofing",
        "SSL Stripping",
        "Session Hijacking",
        "DNS Spoofing",
      ],
    },
  ],
  users: [
    {
      id: 0,
      title: "User Account Fundamentals",
      icon: "🟠",
      color: "#ef4444",
      content:
        "User accounts are like Avengers - each has unique powers and roles. Iron Man (root) has ultimate power, Captain America (sudo) has elevated privileges, Black Panther manages networks.",
      visual: "user",
      points: [
        "Iron Man = UID 0 (root)",
        "Captain America = sudo privileges",
        "Group memberships = teams",
        "Home = /home/ironman",
      ],
    },
    {
      id: 1,
      title: "Linux User Management",
      icon: "🐧",
      color: "#14b8a6",
      content:
        "Linux manages users through system files like /etc/passwd and /etc/shadow. User administration commands provide granular control over account creation and management.",
      visual: "linux",
      code: `# Add new user\nuseradd -m -s /bin/bash alice\n\n# Set password\npasswd alice\n\n# Add to sudo group\nusermod -aG sudo alice\n\n# View user info\nid alice\ncat /etc/passwd | grep alice`,
      points: [
        "useradd ironman → recruit fighter",
        "usermod captainamerica → power upgrade",
        "userdel blackpanther → dismiss warrior",
        "id thor → check power level",
      ],
    },
    {
      id: 2,
      title: "Privilege Escalation",
      icon: "⬆️",
      color: "#eab308",
      content:
        "Privilege escalation occurs when a user gains elevated access beyond what was intended. Understanding this helps defenders protect against unauthorized root access.",
      visual: "privesc",
      code: `# Check sudo permissions\nsudo -l\n\n# SUID binaries (attack vector)\nfind / -perm -4000 2>/dev/null\n\n# Writable cron jobs\ncat /etc/crontab\n\n# Kernel exploit check\nuname -a`,
      points: [
        "Thanos → root (vertical)",
        "Ebony Maw absorbs user (horizontal)",
        "SUID = Outrider regeneration",
        "Weak sudo = Infinity Gauntlet weakness",
      ],
    },
    {
      id: 3,
      title: "Access Control (Team Power Levels)",
      icon: "🔐",
      color: "#3b82f6",
      content:
        "Avengers have different power levels. Iron Man controls everything, Captain America needs permission for big plays, Black Panther manages team communications.",
      visual: "acl",
      points: [
        "Iron Man DAC - full control",
        "Black Panther MAC - strict Wakandan rules", 
        "Captain America RBAC - Team Leader role",
        "Hulk ABAC - rage attributes",
      ],
    },
  ],
  passwords: [
    {
      id: 0,
      title: "Password Hashing",
      icon: "🔒",
      color: "#10b981",
      content:
        "Password hashing transforms plaintext passwords into fixed-length strings using one-way cryptographic functions. Properly hashed passwords cannot be reversed to reveal the original.",
      visual: "hash",
      code: `import hashlib, bcrypt\n\n# MD5 (weak - don't use!)\nhash = hashlib.md5(b'password').hexdigest()\n# 5f4dcc3b5aa765d61d8327deb882cf99\n\n# SHA-256 (better)\nhash = hashlib.sha256(b'password').hexdigest()\n\n# bcrypt (recommended)\nhashed = bcrypt.hashpw(\n  b'password', bcrypt.gensalt(12)\n)`,
      points: [
        "MD5: 128-bit (broken)",
        "SHA-256: 256-bit (good)",
        "bcrypt: adaptive (best)",
        "Argon2: memory-hard (best)",
      ],
    },
    {
      id: 1,
      title: "Salting Passwords",
      icon: "🧂",
      color: "#ec4899",
      content:
        "A salt is random data added to a password before hashing. Salting prevents rainbow table attacks and ensures identical passwords produce different hashes.",
      visual: "salt",
      code: `import bcrypt\n\n# Same password, different salts\np = b'hunter2'\n\nhash1 = bcrypt.hashpw(p, bcrypt.gensalt())\nhash2 = bcrypt.hashpw(p, bcrypt.gensalt())\n\nprint(hash1 != hash2)  # True!\n\n# Verify\nbcrypt.checkpw(p, hash1)  # True\nbcrypt.checkpw(p, hash2)  # True`,
      points: [
        "Random unique salt per user",
        "Stored alongside hash",
        "Defeats rainbow tables",
        "Bcrypt auto-handles salting",
      ],
    },
    {
      id: 2,
      title: "Password Cracking",
      icon: "🔓",
      color: "#f97316",
      content:
        "Password cracking is the process of recovering passwords from stored hashes. Understanding cracking techniques helps build stronger password policies.",
      visual: "crack",
      code: `# Dictionary attack with hashcat\nhashcat -m 0 hash.txt wordlist.txt\n\n# Brute force\nhashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a\n\n# Rule-based\nhashcat -m 0 -r rules/best64.rule \\\n  hash.txt wordlist.txt\n\n# John the Ripper\njohn --wordlist=rockyou.txt shadow.txt`,
      points: [
        "Dictionary attacks",
        "Brute force enumeration",
        "Rainbow table lookups",
        "Rule-based mutations",
      ],
    },
    {
      id: 3,
      title: "Secure Password Policy",
      icon: "✅",
      color: "#22c55e",
      content:
        "A strong password policy combines length, complexity, uniqueness, and modern hashing algorithms to create a robust defense against credential attacks.",
      visual: "policy",
      points: [
        "Minimum 12 characters",
        "Use password managers",
        "Multi-factor authentication",
        "Regular rotation for sensitive accounts",
      ],
    },
  ],
};
