import type { ReactNode } from 'react'
import { image } from '../assets/icons'
import styles from './FooterMenuComponent.module.css'

type Props = {
  /** フッター項目 (FooterMenuItemComponent) */
  children: ReactNode 
}

/**
 * フッターメニュー全体
 * 
 * 引数:
 * - children: ReactNode
 *
 * @example
 * <FooterMenuComponent>
 *   <FooterMenuItemComponent src={image.event} label="イベント" selected />
 *   <FooterMenuItemComponent src={image.account} label="マイページ" />
 * </FooterMenuComponent>
 */
export default function FooterMenuComponent({ children }: Props) {
  return (
    <nav className={styles.footer}>
      {/* 最上部中央の装飾 */}
      <img className={styles.tab} src={image.footerTab} alt="" aria-hidden="true" />
      {children}
    </nav>
  )
}
