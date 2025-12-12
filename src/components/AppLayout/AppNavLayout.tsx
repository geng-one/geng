import { useDisclosure } from '@/hooks/useDelayDisclosure'
import Gear from '@/icons/misc/Gear'
import { useAppStore } from '@/store'
import { colors } from '@/theme/cssVariables'
import { appLayoutPaddingX } from '@/theme/detailConfig'
import {
  Box,
  Flex,
  HStack,
  Menu,
  MenuButton,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  SystemStyleObject,
  Button,
  useColorMode
} from '@chakra-ui/react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import React, { ReactNode, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Desktop, Mobile } from '../MobileDesktop'
import SolWallet from '../SolWallet'
import { MobileBottomNavbar } from './MobileBottomNavbar'
import { ColorThemeSettingField } from './components/ColorThemeSettingField'
import { DefaultExplorerSettingField } from './components/DefaultExplorerSettingField'
import { LanguageSettingField } from './components/LanguageSettingField'
import { NavMoreButtonMenuPanel } from './components/NavMoreButtonMenuPanel'
import { RPCConnectionSettingField } from './components/RPCConnectionSettingField'
import { Divider } from './components/SettingFieldDivider'
import { SlippageToleranceSettingField } from './components/SlippageToleranceSettingField'
import { VersionedTransactionSettingField } from './components/VersionedTransactionSettingField'
import { PriorityButton } from './components/PriorityButton'
import DisclaimerModal from './components/DisclaimerModal'
import AppVersion from './AppVersion'
import TagNewIcon from '@/icons/misc/TagNewIcon'
import { useReferrerQuery } from '@/features/Launchpad/utils'
import { TorqueButton } from '@/features/Torque'
import UserIcon from '@/icons/misc/UserIcon'
import TwitterIcon from '@/icons/misc/TwitterIcon'
import NextLink from 'next/link'
import { Link as LinkUI, } from '@chakra-ui/react'
import TelegrameIcon from '@/icons/misc/TelegrameIcon'
export interface NavSettings {
  // colorTheme: 'dark' | 'light'
}

function AppNavLayout({
  children,
  overflowHidden
}: {
  children: ReactNode
  /** use screen height */
  overflowHidden?: boolean
}) {
  const { t } = useTranslation()
  const { pathname } = useRouter()
  const queryReferrer = useReferrerQuery('?')
  const publicKey = useAppStore((s) => s.publicKey)
  const { colorMode } = useColorMode()
  const isLight = colorMode === 'light'

  return (
    <Flex direction="column" id="app-layout" height="full" overflow={overflowHidden ? 'hidden' : 'auto'}>
      <HStack
        className="navbar"
        flex="none"
        height={['64px', '80px']}
        px={['20px', 0, '38px']}
        gap={['4px', 0, 0, 'max(64px, 6.1vw)']}
        alignItems="center"
        justifyContent="space-between"
      >
        <Desktop>
          <Box flexShrink={0} display="flex" alignItems="center" gap="12px">
            <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
              <img src="/logo.png" style={{width: '40px', height: '40px'}} alt="" />
              <img src="/images/logo.png" style={{ height: '48px'}} alt="" />
            </Link>
            <LinkUI
              as={NextLink}
              href={'https://x.com/geng_one'}
              isExternal
              onClick={(e) => {
                e.stopPropagation()
              }}
            >
              <TwitterIcon fontSize={24} width={24} height={24} color={colors.textLaunchpadLink} />
            </LinkUI>
            <LinkUI
              as={NextLink}
              href={'https://t.me/geng_one'}
              isExternal
              onClick={(e) => {
                e.stopPropagation()
              }}
            >
              <TelegrameIcon fontSize={24} width={24} height={24} color={colors.textLaunchpadLink} />
            </LinkUI>
          </Box>
        </Desktop>
        <Mobile>
          <HStack>
            <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
              <img src="/logo.png" style={{width: '34px', height: '34px'}} alt="" />
              <img src="/images/logo.png" style={{ height: '32px'}} alt="" />
            </Link>
            
          </HStack>
        </Mobile>

        {/* nav routes */}
        <Desktop>
          <HStack flexGrow={1} justify="start" overflow={['auto', 'visible']} gap={[15, 0, 15]}>
          </HStack>
        </Desktop>

        {/* wallet button */}
        <Flex gap={[0.5, 2]} align="center">
          <Link
            href={`/launchpad/profile?wallet=${publicKey ? publicKey.toBase58() : ''}${queryReferrer.replace('?', '&')}`}
            shallow
          >
            <Mobile>
              <UserIcon width="20px" height="20px" style={{marginRight: 8}} color={colors.buttonPrimary__01} />
            </Mobile>
            <Desktop>
              <UserIcon width="28px" height="28px" style={{marginRight: 16}} color={colors.buttonPrimary__01} />
            </Desktop>
          </Link>
          <Link href={`/launchpad/create${queryReferrer}`} shallow>
            <Desktop>
              <Button
                width="8.75rem"
                transition="200ms"
                background={
                  isLight
                    ? 'linear-gradient(272.03deg, #4F53F3 2.63%, #8C6EEF 95.31%)'
                    : 'linear-gradient(90deg, #00FFA0 3.76%, #99E265 78.34%)'
                }
              >
                {t('launchpad.launch_token')}
              </Button>
            </Desktop>
            <Mobile>
              <Button
                size={'sm'}
                width="4.75rem"
                transition="200ms"
                background={
                  isLight
                    ? 'linear-gradient(272.03deg, #4F53F3 2.63%, #8C6EEF 95.31%)'
                    : 'linear-gradient(90deg, #00FFA0 3.76%, #99E265 78.34%)'
                }
              >
                {t('launchpad.launch_token')}
              </Button>
            </Mobile>
            
          </Link>
          <SolWallet />
        </Flex>
      </HStack>

      <Box
        px={appLayoutPaddingX}
        pt={[0, 4]}
        flex={1}
        overflow={overflowHidden ? 'hidden' : 'auto'}
        display="flex"
        flexDirection="column"
        justifyItems={'flex-start'}
        sx={{
          scrollbarGutter: 'stable',
          contain: 'size',
          '& > *': {
            // for flex-col container
            flex: 'none'
          }
        }}
      >
        {children}
      </Box>
      
    </Flex>
  )
}

function RouteLink({
  href,
  isActive,
  title,
  external = false,
  sx,
  slotAfter
}: {
  href: string
  isActive: boolean
  title: string | React.ReactNode
  external?: boolean
  sx?: SystemStyleObject
  slotAfter?: ReactNode
}) {
  return (
    <Link
      href={href}
      shallow
      {...(external
        ? {
            target: '_blank',
            rel: 'noopener noreferrer'
          }
        : {})}
    >
      <Flex
        textColor={isActive ? colors.textSecondary : colors.textTertiary}
        fontSize={['md', 'md', 'lg']}
        px={4}
        py={2}
        rounded="xl"
        transition="200ms"
        _hover={{ bg: colors.backgroundLight, color: colors.textSecondary }}
        alignItems="center"
        sx={sx}
      >
        {title}
        {slotAfter}
      </Flex>
    </Link>
  )
}

function SettingsMenu() {
  const { isOpen, onClose, onOpen } = useDisclosure()
  const triggerRef = useRef<HTMLDivElement>(null)
  return (
    <>
      <Box
        w={10}
        h={10}
        p="0"
        onClick={() => onOpen()}
        _hover={{ bg: colors.backgroundLight }}
        rounded="full"
        display="grid"
        placeContent="center"
        cursor="pointer"
        ref={triggerRef}
      >
        <Gear />
      </Box>
      <SettingsMenuModalContent isOpen={isOpen} onClose={onClose} triggerRef={triggerRef} />
    </>
  )
}

function SettingsMenuModalContent(props: { isOpen: boolean; triggerRef: React.RefObject<HTMLDivElement>; onClose: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()
  const triggerPanelGap = 8
  const isMobile = useAppStore((s) => s.isMobile)
  const getTriggerRect = () => props.triggerRef.current?.getBoundingClientRect()

  return (
    <Modal size={'lg'} isOpen={props.isOpen} onClose={props.onClose}>
      <ModalOverlay />
      <ModalContent
        css={{
          transform: (() => {
            const triggerRect = getTriggerRect()
            return (
              triggerRect
                ? `translate(${isMobile ? 0 : -(window.innerWidth - triggerRect.right)}px, ${
                    triggerRect.bottom + triggerPanelGap
                  }px) !important`
                : undefined
            ) as string | undefined
          })()
        }}
        ref={contentRef}
        marginTop={0}
        marginRight={['auto', 0]}
      >
        <ModalHeader>{t('setting_board.panel_title')}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <SlippageToleranceSettingField />
          <Divider />
          <SlippageToleranceSettingField variant="liquidity" />
          <Divider />
          <VersionedTransactionSettingField />
          <Divider />
          <DefaultExplorerSettingField />
          <Divider />
          <LanguageSettingField />
          <Divider />
          <ColorThemeSettingField />
          <Divider />
          <RPCConnectionSettingField />
          <Divider />
          <AppVersion />
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default AppNavLayout
