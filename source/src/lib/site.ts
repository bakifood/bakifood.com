import site from '../data/site.json';
import { formatPhoneDisplay, telLink, zaloLink } from './contact';

/** All contact links come from src/data/site.json (F15.3). */
export const LINKS = {
  tel: telLink(site.hotline),
  hotline: formatPhoneDisplay(site.hotline),
  zalo: zaloLink(site.zalo),
  zaloDisplay: formatPhoneDisplay(site.zalo),
  messenger: site.messenger,
  facebook: site.facebook,
  instagram: site.instagram,
  tiktok: site.tiktok,
  youtube: site.youtube,
  email: site.email,
  mailto: `mailto:${site.email}`,
};

export const NAV = [
  { href: '/', label: 'Trang chủ' },
  { href: '/san-pham/', label: 'Sản phẩm' },
  { href: '/gia-cong-san-xuat/', label: 'Gia công & Sản xuất' },
  { href: '/gioi-thieu/', label: 'Giới thiệu' },
  { href: '/lien-he/', label: 'Liên hệ' },
];

export const POLICY_LINKS = [
  { slug: 'dieu-khoan', label: 'Điều khoản' },
  { slug: 'bao-mat', label: 'Chính sách bảo mật' },
  { slug: 'thanh-toan', label: 'Chính sách thanh toán' },
  { slug: 'giao-hang', label: 'Chính sách giao hàng' },
  { slug: 'doi-tra-hoan-tien', label: 'Đổi trả, hoàn tiền' },
  { slug: 'kiem-hang', label: 'Kiểm hàng' },
  { slug: 'huong-dan-mua-hang', label: 'Hướng dẫn mua hàng' },
];

export { site };
