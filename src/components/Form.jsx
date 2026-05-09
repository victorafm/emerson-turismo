// Form.jsx
import { useState } from 'react';
import {
  Box,
  Flex,
  VStack,
  Heading,
  Text,
  Input,
  Button,
  FormControl,
  FormLabel,
  Select,
  FormErrorMessage,
  useBreakpointValue,
  useToast,
} from '@chakra-ui/react';
import InputMask from 'react-input-mask';

export default function Form() {
  const toast = useToast();

  // Step do formulário
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    grupo: '',
    tipoViagem: '',
    viagemNacional: '',
    viagemInternacional: '',
  });

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePhone = (phone) => /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(phone);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (!formData.nome || !formData.email || !formData.telefone) {
      toast({
        title: 'Preencha todos os campos obrigatórios.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    if (!validateEmail(formData.email)) {
      toast({
        title: 'E-mail inválido.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    if (!validatePhone(formData.telefone)) {
      toast({
        title: 'Telefone inválido. Ex: (11) 91234-5678',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    setStep(2);
  };

  const handleSubmit = () => {
    toast({
      title: 'Formulário enviado com sucesso!',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    // Aqui você pode enviar os dados para o backend
  };

  // Largura do form responsiva
  const formWidth = useBreakpointValue({ base: 'full', md: '600px' });

  return (
    <Flex
      direction={{ base: 'column', md: 'row' }}
      align="center"
      justify="center"
      gap={{ base: 6, md: 12 }}
      py={10}
      px={{ base: 4, md: 16 }}
    >
      {/* Texto */}
      <VStack
        spacing={4}
        align="flex-start"
        w="full"
        maxW={{ base: '100%', md: '400px' }}
        color="white"
        textAlign={{ base: 'center', md: 'left' }}
      >
        <Heading as="h1" size="2xl">
          Descubra sua próxima viagem!
        </Heading>
        <Text fontSize="lg">Escolha seu destino e receba ofertas exclusivas.</Text>
      </VStack>

      {/* Form */}
      <Box
        bg="white"
        borderRadius="2xl"
        p={{ base: 6, md: 8 }}
        w="full"
        maxW={formWidth}
        boxShadow="xl"
      >
        <VStack spacing={4} align="stretch">
          <Heading as="h2" size="lg" textAlign="center" color="brand.600">
            {step === 1 ? 'Entre em Contato' : 'Seus Interesses'}
          </Heading>

          {step === 1 && (
            <>
              <FormControl isInvalid={formData.nome === ''}>
                <FormLabel color="brand.600">Nome</FormLabel>
                <Input
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  focusBorderColor="brand.500"
                />
                {formData.nome === '' && <FormErrorMessage>Campo obrigatório</FormErrorMessage>}
              </FormControl>

              <FormControl isInvalid={formData.email && !validateEmail(formData.email)}>
                <FormLabel color="brand.600">E-mail</FormLabel>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  focusBorderColor="brand.500"
                />
                {formData.email && !validateEmail(formData.email) && (
                  <FormErrorMessage>E-mail inválido</FormErrorMessage>
                )}
              </FormControl>

              <FormControl isInvalid={formData.telefone && !validatePhone(formData.telefone)}>
                <FormLabel color="brand.600">Telefone</FormLabel>
                <Input
                  as={InputMask}
                  mask="(99) 99999-9999"
                  maskChar=""
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="(11) 91234-5678"
                  focusBorderColor="brand.500"
                />
                {formData.telefone && !validatePhone(formData.telefone) && (
                  <FormErrorMessage>Formato inválido. Ex: (11) 91234-5678</FormErrorMessage>
                )}
              </FormControl>

              <Button
                bg="brand.500"
                _hover={{ bg: 'brand.600' }}
                color="white"
                size="lg"
                w="full"
                onClick={handleNext}
              >
                Próximo
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <FormControl>
                <FormLabel color="brand.700">Já viajou em grupo?</FormLabel>
                <Select
                  name="grupo"
                  value={formData.grupo}
                  onChange={handleChange}
                  placeholder="Selecione"
                  focusBorderColor="brand.500"
                >
                  <option value="sim">Sim</option>
                  <option value="nao">Não</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel color="brand.700">Viagem Internacional ou Nacional?</FormLabel>
                <Select
                  name="tipoViagem"
                  value={formData.tipoViagem}
                  onChange={handleChange}
                  placeholder="Selecione"
                  focusBorderColor="brand.500"
                >
                  <option value="nacional">Nacional</option>
                  <option value="internacional">Internacional</option>
                  <option value="ambas">Ambas</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel color="brand.700">Viagens Nacionais</FormLabel>
                <Select
                  name="viagemNacional"
                  value={formData.viagemNacional}
                  onChange={handleChange}
                  placeholder="Escolha sua viagem"
                  focusBorderColor="brand.500"
                >
                  <option value="marrocos">Marrocos Out/Nov</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel color="brand.700">Viagens Internacionais</FormLabel>
                <Select
                  name="viagemInternacional"
                  value={formData.viagemInternacional}
                  onChange={handleChange}
                  placeholder="Escolha sua viagem"
                  focusBorderColor="brand.500"
                >
                  <option value="paris">Paris Dezembro</option>
                </Select>
              </FormControl>

              <Button
                bg="brand.500"
                _hover={{ bg: 'brand.600' }}
                color="white"
                size="lg"
                w="full"
                onClick={handleSubmit}
              >
                Enviar
              </Button>
            </>
          )}
        </VStack>
      </Box>
    </Flex>
  );
}
