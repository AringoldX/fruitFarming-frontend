'use client';
import React, {useState, useEffect} from 'react';
import { GetServerSideProps } from 'next';
import PlayingGame from "@/components/PlayingGame";

type Props = {
  id: string;
};

const Playing: React.FC<Props> = ({id}) => {
  const [level, setLevel] = useState<string>('');
  useEffect(() => {
    setLevel(id && ["1", "2", "3"].includes(id) ? `playingLand_${id}.png` : '');
  }, [id])
  return (
    <PlayingGame id={id} level={level} />
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as { id: string };
  return {
    props: {
      id,
    },
  };
};

export default Playing;