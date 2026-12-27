include $(TOPDIR)/rules.mk

LUCI_TITLE:=SFP Port Speed Selector (er2260t)
LUCI_DESCRIPTION:=Per-port SFP+ SerDes speed selector (sfp_speed uci option, applied by sfp_link_speed)
LUCI_DEPENDS:=+luci-base
LUCI_PKGARCH:=all

PKG_VERSION:=1.0
PKG_RELEASE:=1
PKG_LICENSE:=GPL-2.0

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature