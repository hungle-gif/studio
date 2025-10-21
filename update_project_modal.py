#!/usr/bin/env python3
"""
Script to update AddProjectModal.tsx with full team support for Additional Packages and Milestones
"""

# Read the current file
with open('frontend/components/projects/AddProjectModal.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Part 1: Update Additional Package structure to include team
additional_pkg_old = """  // Additional package management
  const addAdditionalPackage = () => {
    setFormData(prev => ({
      ...prev,
      additional_packages: [...prev.additional_packages, {
        package_type: '',
        package_name: '',
        package_price: 0,
        package_discount: 0,
        package_final_price: 0,
        notes: ''
      }]
    }));
  };"""

additional_pkg_new = """  // Additional package management
  const addAdditionalPackage = () => {
    setFormData(prev => ({
      ...prev,
      additional_packages: [...prev.additional_packages, {
        package_type: '',
        package_name: '',
        package_price: 0,
        package_discount: 0,
        package_final_price: 0,
        notes: '',
        team: {
          main_photographer: { employee: '', salary: 0, bonus: 0 },
          assist_photographers: [],
          makeup_artists: [],
          retouch_artists: []
        }
      }]
    }));
  };"""

content = content.replace(additional_pkg_old, additional_pkg_new)

# Part 2: Add team management functions for additional packages (insert after updateAdditionalPackage)
insert_after = """  const updateAdditionalPackage = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((item, i) => {
        if (i === index) {
          const updated = { ...item, [field]: value };
          if (field === 'package_price' || field === 'package_discount') {
            updated.package_final_price = (updated.package_price || 0) - (updated.package_discount || 0);
          }
          return updated;
        }
        return item;
      })
    }));
  };"""

new_functions = """  const updateAdditionalPackage = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((item, i) => {
        if (i === index) {
          const updated = { ...item, [field]: value };
          if (field === 'package_price' || field === 'package_discount') {
            updated.package_final_price = (updated.package_price || 0) - (updated.package_discount || 0);
          }
          return updated;
        }
        return item;
      })
    }));
  };

  // Additional package team management
  const updateAdditionalPackageTeam = (pkgIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? { ...pkg, team: { ...pkg.team, [field]: value } } : pkg
      )
    }));
  };

  const addAdditionalPackageAssist = (pkgIndex: number) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            assist_photographers: [...pkg.team.assist_photographers, { employee: '', salary: 0, bonus: 0 }]
          }
        } : pkg
      )
    }));
  };

  const removeAdditionalPackageAssist = (pkgIndex: number, assistIndex: number) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            assist_photographers: pkg.team.assist_photographers.filter((_, j) => j !== assistIndex)
          }
        } : pkg
      )
    }));
  };

  const updateAdditionalPackageAssist = (pkgIndex: number, assistIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            assist_photographers: pkg.team.assist_photographers.map((item, j) =>
              j === assistIndex ? { ...item, [field]: value } : item
            )
          }
        } : pkg
      )
    }));
  };

  const addAdditionalPackageMakeup = (pkgIndex: number) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            makeup_artists: [...pkg.team.makeup_artists, { employee: '', salary: 0, bonus: 0 }]
          }
        } : pkg
      )
    }));
  };

  const removeAdditionalPackageMakeup = (pkgIndex: number, makeupIndex: number) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            makeup_artists: pkg.team.makeup_artists.filter((_, j) => j !== makeupIndex)
          }
        } : pkg
      )
    }));
  };

  const updateAdditionalPackageMakeup = (pkgIndex: number, makeupIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            makeup_artists: pkg.team.makeup_artists.map((item, j) =>
              j === makeupIndex ? { ...item, [field]: value } : item
            )
          }
        } : pkg
      )
    }));
  };

  const addAdditionalPackageRetouch = (pkgIndex: number) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            retouch_artists: [...pkg.team.retouch_artists, { employee: '', salary: 0, bonus: 0, quantity: 0 }]
          }
        } : pkg
      )
    }));
  };

  const removeAdditionalPackageRetouch = (pkgIndex: number, retouchIndex: number) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            retouch_artists: pkg.team.retouch_artists.filter((_, j) => j !== retouchIndex)
          }
        } : pkg
      )
    }));
  };

  const updateAdditionalPackageRetouch = (pkgIndex: number, retouchIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      additional_packages: prev.additional_packages.map((pkg, i) =>
        i === pkgIndex ? {
          ...pkg,
          team: {
            ...pkg.team,
            retouch_artists: pkg.team.retouch_artists.map((item, j) =>
              j === retouchIndex ? { ...item, [field]: value } : item
            )
          }
        } : pkg
      )
    }));
  };

  // Milestone team management
  const updateMilestoneTeam = (milestoneIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? { ...milestone, team: { ...milestone.team, [field]: value } } : milestone
      )
    }));
  };

  const addMilestoneAssist = (milestoneIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            assist_photographers: [...milestone.team.assist_photographers, { employee: '', salary: 0, bonus: 0 }]
          }
        } : milestone
      )
    }));
  };

  const removeMilestoneAssist = (milestoneIndex: number, assistIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            assist_photographers: milestone.team.assist_photographers.filter((_, j) => j !== assistIndex)
          }
        } : milestone
      )
    }));
  };

  const updateMilestoneAssist = (milestoneIndex: number, assistIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            assist_photographers: milestone.team.assist_photographers.map((item, j) =>
              j === assistIndex ? { ...item, [field]: value } : item
            )
          }
        } : milestone
      )
    }));
  };

  const addMilestoneMakeup = (milestoneIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            makeup_artists: [...milestone.team.makeup_artists, { employee: '', salary: 0, bonus: 0 }]
          }
        } : milestone
      )
    }));
  };

  const removeMilestoneMakeup = (milestoneIndex: number, makeupIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            makeup_artists: milestone.team.makeup_artists.filter((_, j) => j !== makeupIndex)
          }
        } : milestone
      )
    }));
  };

  const updateMilestoneMakeup = (milestoneIndex: number, makeupIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            makeup_artists: milestone.team.makeup_artists.map((item, j) =>
              j === makeupIndex ? { ...item, [field]: value } : item
            )
          }
        } : milestone
      )
    }));
  };

  const addMilestoneRetouch = (milestoneIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            retouch_artists: [...milestone.team.retouch_artists, { employee: '', salary: 0, bonus: 0, quantity: 0 }]
          }
        } : milestone
      )
    }));
  };

  const removeMilestoneRetouch = (milestoneIndex: number, retouchIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            retouch_artists: milestone.team.retouch_artists.filter((_, j) => j !== retouchIndex)
          }
        } : milestone
      )
    }));
  };

  const updateMilestoneRetouch = (milestoneIndex: number, retouchIndex: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex ? {
          ...milestone,
          team: {
            ...milestone.team,
            retouch_artists: milestone.team.retouch_artists.map((item, j) =>
              j === retouchIndex ? { ...item, [field]: value } : item
            )
          }
        } : milestone
      )
    }));
  };"""

content = content.replace(insert_after, new_functions)

# Write the updated content
with open('frontend/components/projects/AddProjectModal.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("✅ Step 1: Added team management functions")
print("✅ Step 2: Updated Additional Package structure")
print("✅ Now need to add UI components...")
