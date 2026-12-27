include $(TOPDIR)/rules.mk

LUCI_TITLE:=NSS Offload status page
LUCI_DESCRIPTION:=Status -> NSS Offload: renders 'nss-status -j' (firmware state, cores, ports, ECM acceleration counts, SQM/fast-lane health) in LuCI.
LUCI_DEPENDS:=+luci-base +nss-tools
LUCI_PKGARCH:=all

include $(TOPDIR)/feeds/luci/luci.mk