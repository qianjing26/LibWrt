include $(TOPDIR)/rules.mk

PKG_NAME:=nss-tools
PKG_VERSION:=1
PKG_RELEASE:=1
PKG_BUILD_DIR:=$(BUILD_DIR)/$(PKG_NAME)

include $(INCLUDE_DIR)/package.mk

define Package/nss-tools
  SECTION:=utils
  CATEGORY:=Utilities
  TITLE:=NSS offload helper scripts and services
endef

define Package/nss-tools/description
  nss-status / nss-up / nss-recovery / edma-dump helpers, init scripts,
  sysctl networking tuning and hotplug RPS helper for the Qualcomm NSS
  offload data plane (backed from the TL-ER2260T reference build).
endef

define Build/Compile
endef

define Package/nss-tools/install
	$(CP) ./root/* $(1)/
endef

$(eval $(call BuildPackage,nss-tools))