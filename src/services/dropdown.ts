// Client for the IMSET API dropdowns: api/Dropdown/{GetQuantities,GetEquipmentTypes,GetBuyTypes}.
const base = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:5080').replace(/\/+$/, '');

export interface DropdownItem {
  id: string;
  displayText: string;
}

async function fetchDropdown(action: 'GetQuantities' | 'GetEquipmentTypes' | 'GetBuyTypes'): Promise<DropdownItem[]> {
  const res = await fetch(`${base}/api/Dropdown/${action}`);
  if (!res.ok) throw new Error(String(res.status));
  const data = (await res.json()) as { success?: boolean; items?: DropdownItem[] };
  if (data.success === false) throw new Error('Dropdown request failed');
  return (data.items ?? []).filter((i) => i.displayText?.trim());
}

export const getQuantities = () => fetchDropdown('GetQuantities');
export const getEquipmentTypes = () => fetchDropdown('GetEquipmentTypes');
export const getBuyTypes = () => fetchDropdown('GetBuyTypes');
