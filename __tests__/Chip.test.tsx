import { fireEvent, render, screen } from '@testing-library/react-native';
import Chip from '../components/Chip';

test('o chip mostra o texto e avisa quando é tocado', async () => {
  const aoTocar = jest.fn(); // função espiã: conta quantas vezes foi chamada
  await render(<Chip texto="Achados" ativo={false} onPress={aoTocar} />);

  await fireEvent.press(screen.getByText('Achados'));

  expect(aoTocar).toHaveBeenCalledTimes(1);
});
