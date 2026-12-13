'use client';

import { useEffect, useState } from 'react';

export default function Tenure() {
  const [months, setMonths] = useState<number>();

  useEffect(() => {
    const now = new Date();
    setMonths((now.getFullYear() - 2023) * 12 + now.getMonth() - 10);
  }, []);

  return <p className="annotation">Time at Bari · {months ?? '––'} months including internship</p>;
}
