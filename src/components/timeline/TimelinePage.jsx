import { useState } from 'react';
import useFocusWhenShown from '../../hooks/useFocusWhenShown.js';
import { NEWEST_FIRST, POSTS } from '../../utils/officers.js';
import SubPage from '../shared/SubPage.jsx';
import TimelineChart from './TimelineChart.jsx';
import './TimelinePage.css';

/** One bar per tenure since 1945, for commanders or for chiefs of staff. */
export default function TimelinePage({ hidden, onBack }) {
  const [post, setPost] = useState('commander');
  const headingRef = useFocusWhenShown(hidden);
  const officers = NEWEST_FIRST.filter((officer) => officer.post === post);

  return (
    <SubPage hidden={hidden} onBack={onBack}>
      <h2 ref={headingRef} tabIndex={-1}>
        Time served
      </h2>
      <p>
        Each bar is one tenure, and the number is its length in years. Click a bar to open the
        profile.
      </p>

      <div className="timeline-page__posts" role="group" aria-label="Post">
        {Object.entries(POSTS).map(([key, { plural }]) => (
          <button
            key={key}
            type="button"
            className="pill"
            aria-pressed={key === post}
            onClick={() => setPost(key)}
          >
            {plural}
          </button>
        ))}
        <span>{officers.length} officers</span>
      </div>

      <TimelineChart officers={officers} />
    </SubPage>
  );
}
