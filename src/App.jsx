import foto from './assets/Absolute cinema.jpeg'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  Avatar,
  Box
} from '@mui/material'

export default function App() {
  const projects = [
    {
      title: 'Website HTML CSS JS',
      desc: 'Website sederhana 2 halaman menggunakan HTML, CSS, dan JavaScript.'
    },
    {
      title: 'Aplikasi Cafe Android',
      desc: 'Aplikasi Android Studio untuk menghitung total pesanan cafe.'
    },
    {
      title: 'Belajar Java',
      desc: 'Project latihan Java tentang array dan perulangan.'
    }
  ]

  return (
    <Box sx={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            Profil Saya
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 5 }}>
        <Box
          sx={{
            textAlign: 'center',
            background: 'white',
            p: 4,
            borderRadius: 4,
            mb: 5
          }}
        >
          <Avatar
            src={foto}
            sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
          />

          <Typography variant="h3" fontWeight="bold">
            Ahmad Ferdi
          </Typography>

          <Typography variant="h6" color="text.secondary">
            Mahasiswa Teknik Informatika
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Saya bisa menggunakan HTML, CSS, JavaScript, Java, dan Android Studio.
          </Typography>
        </Box>

        <Typography variant="h4" sx={{ mb: 3 }}>
          Portofolio
        </Typography>

        <Grid container spacing={3}>
          {projects.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ borderRadius: 4 }}>
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {item.title}
                  </Typography>

                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}