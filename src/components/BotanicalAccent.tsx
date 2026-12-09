import React from 'react';

interface BotanicalProps {
  className?: string;
}

export const BotanicalBranchLeft: React.FC<BotanicalProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M22 246C42 190 74 134 142 36"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M54 188C34 176 20 156 18 134C38 142 52 162 54 188Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M72 156C96 154 118 140 128 118C104 118 82 132 72 156Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M94 118C74 104 64 82 68 58C88 70 98 92 94 118Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M116 82C138 78 156 64 164 44C142 46 124 60 116 82Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M142 36C136 20 140 8 150 4C156 16 152 28 142 36Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <circle cx="56" cy="112" r="2.2" fill="currentColor" opacity="0.45" />
    <circle cx="132" cy="144" r="2.2" fill="currentColor" opacity="0.45" />
  </svg>
);

export const BotanicalSprigRight: React.FC<BotanicalProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M142 206C120 154 90 102 36 22"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M114 152C132 138 144 118 142 96C122 106 112 128 114 152Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M92 114C68 112 46 98 38 76C62 76 82 90 92 114Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M66 72C82 58 88 38 82 18C66 30 60 50 66 72Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
    <path
      d="M36 22C24 28 14 24 10 14C22 10 32 14 36 22Z"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
    />
  </svg>
);
