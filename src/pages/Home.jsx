import { Flex, Box } from '@chakra-ui/react';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <Flex direction="column" minH="100vh">
      <Box flex="1">
        <Hero />
      </Box>
      <Footer />
    </Flex>
  );
}
