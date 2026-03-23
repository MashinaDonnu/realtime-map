import { Alert, Box, Button, FormControl, FormHelperText, Input, InputLabel } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { useStore } from '@/app/providers/store';
import {type ChangeEvent, type KeyboardEvent, useState} from 'react';

export const AuthForm = observer(() => {
  const [authKey, setAuthKey] = useState<string>('');

  const {
      sessionStore
  } = useStore();

  const auth = () => {
      sessionStore.login(authKey.trim());
  };

  const onChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      sessionStore.clearError();
      setAuthKey(e.target.value);
  };

  const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
          auth();
      }
  };

  return (
    <Box
      sx={{
        height: 'fit-content',
        width: '40rem',
        marginTop: '15rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 2,
        padding: 2,
        backgroundColor: '#fff',
        borderRadius: '4px',
      }}
    >
      {sessionStore.error && (
        <Alert severity="error" sx={{ width: '100%' }}>
          {sessionStore.error}
        </Alert>
      )}
      <FormControl sx={{ width: '100%' }} error={Boolean(sessionStore.error)}>
        <InputLabel htmlFor="token">Access Token</InputLabel>
        <Input
          id="token"
          aria-describedby="helper-text"
          value={authKey}
          onChange={onChange}
          onKeyDown={onKeyDown}
        />
        <FormHelperText id="helper-text">
            Provide an access token to login the system
        </FormHelperText>
      </FormControl>
      <Button
        sx={{ alignSelf: 'end' }}
        onClick={auth}
        disabled={!authKey.trim() || sessionStore.isLoading}
      >
        {sessionStore.isLoading ? 'Loading...' : 'Submit'}
      </Button>
    </Box>
  );
});
