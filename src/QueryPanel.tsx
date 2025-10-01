import { QueryDisplay } from '@/QueryDisplay.tsx';
import { useLocalStorage } from '@/LocalStorage.ts';
import { allItems } from '@/model/sectors.ts';
import { MultiSelect } from 'primereact/multiselect';

export const QueryPanel = () => {
  const [items, setItems] = useLocalStorage('items', []);

  const options = allItems().map((item) => ({
    name: item.toString(),
    value: item.toString(),
  }));

  return (
    <div>
      <MultiSelect
        value={items}
        onChange={(e) => setItems(e.value)}
        options={options}
        optionLabel={'name'}
        display={'chip'}
        filter={true}
        placeholder={'Select Items'}
        className="w-full"
      />

      <QueryDisplay items={items} />
    </div>
  );
};
