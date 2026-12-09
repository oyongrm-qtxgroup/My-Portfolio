// The Voiceprint theme for Astryx (src/themes/voiceprint), shown on the same panel in
// light and dark. Built from Astryx's ThemeShowcase block. Page: src/pages/astryx-preview.astro.
import { useState } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Grid } from '@astryxdesign/core/Grid';
import { Stack } from '@astryxdesign/core/Stack';
import { StatusDot } from '@astryxdesign/core/StatusDot';
import { Switch } from '@astryxdesign/core/Switch';
import { Table } from '@astryxdesign/core/Table';
import { Heading, Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import AstryxRoot from './AstryxRoot';

// What the theme maps: each site token, and the Astryx colour token it sets.
const roles = [
  { site: '--bg', astryx: 'background-body' },
  { site: '--surface', astryx: 'background-surface' },
  { site: '--ink', astryx: 'text-primary' },
  { site: '--ink-2', astryx: 'text-secondary' },
  { site: '--signal', astryx: 'accent' },
];

type Row = (typeof roles)[number];
const token = (name: string) => <Text type="code">{name}</Text>;
const columns = [
  { key: 'site', header: 'Site token', renderCell: (row: Row) => token(row.site) },
  { key: 'astryx', header: 'Astryx token (--color-…)', renderCell: (row: Row) => token(row.astryx) },
];

function ModePanel({ title, note }: { title: string; note: string }) {
  const [email, setEmail] = useState('');
  const [isReduced, setIsReduced] = useState(false);
  return (
    <Card padding={6} width="100%">
      <Stack direction="vertical" gap={5}>
        <Stack direction="vertical" gap={2}>
          <Stack direction="horizontal" gap={2} vAlign="center">
            <Heading level={2}>{title}</Heading>
            <StatusDot variant="accent" label="Signal" />
          </Stack>
          <Text color="secondary">{note}</Text>
        </Stack>

        <Stack direction="horizontal" gap={2} wrap="wrap">
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Ghost" variant="ghost" />
        </Stack>

        <Stack direction="vertical" gap={3}>
          <TextInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
          <Switch label="Reduce motion" value={isReduced} onChange={setIsReduced} />
        </Stack>

        <Stack direction="vertical" gap={2}>
          <Heading level={3}>Colour roles</Heading>
          <Table data={roles} columns={columns} idKey="site" density="compact" />
        </Stack>
      </Stack>
    </Card>
  );
}

export default function ThemePreview() {
  return (
    <AstryxRoot>
      <AppShell height="auto" variant="wash" contentPadding={6}>
        <Stack direction="vertical" gap={6} maxWidth={1240} width="100%">
          <Stack direction="vertical" gap={2}>
            <Heading level={1}>Voiceprint for Astryx</Heading>
            <Text color="secondary">
              Astryx components in the site's own theme: the same panel in light (paper) and dark (night).
            </Text>
          </Stack>
          <Grid columns={{ minWidth: 420, repeat: 'fit' }} gap={4} width="100%">
            <AstryxRoot mode="light">
              <ModePanel title="Light" note="Paper: a pale ground with the same coral signal." />
            </AstryxRoot>
            <AstryxRoot mode="dark">
              <ModePanel title="Dark" note="Night: a near-black ground lit by coral." />
            </AstryxRoot>
          </Grid>
        </Stack>
      </AppShell>
    </AstryxRoot>
  );
}
