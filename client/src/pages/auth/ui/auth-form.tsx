import { Box, Button, FormControl, FormHelperText, Input, InputLabel } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { useStore } from '@/app/providers/store';
import {useState} from "react";

export const AuthForm = observer(() => {
  const [authKey, setAuthKey] = useState<string>('');

  const {
      sessionStore
  } = useStore();

  const auth = async () => {
      try {
          if (authKey) {
              sessionStore.auth(authKey);
          }
      } catch (e) {

      }
  }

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
      <FormControl sx={{ width: '100%' }}>
        <InputLabel htmlFor="token">Access Token</InputLabel>
        <Input
          id="token"
          aria-describedby="helper-text"
          onChange={(e) => setAuthKey(e.target.value)}
        />
        <FormHelperText id="helper-text">
            Provide an access token to login the system
        </FormHelperText>
      </FormControl>
      <Button sx={{ alignSelf: 'end' }} onClick={auth}>
        Submit
      </Button>
    </Box>
  );
});
