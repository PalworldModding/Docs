---
sidebar_position: 2
---

# Creating Blueprints

Now, what can we do with Logic mods? A lot, of course.

## Requirements
- You've installed [**Palworld Modding Kit**](../../palworld-modding-kit/prerequisites), [**UE4SS**](../../../users/ue4ss/downloading.md) and [**FModel**](../../useful-tools/fmodel.mdx) and understand how to use them.

- It's recommended to read the [**Introduction**](./introduction.md).

- A basic understanding of **Unreal Engine** is once again recommended.

## FModel
### Digging and finding

We will be editing and adding to some of the game's blueprints, as provided by the Modding Kit. To find them, we'll be using FModel.

![Gif of opening Pal-Windows and the folder](./assets/CreatingBlueprints/fModelBrowser.gif)

Open FModel and head to `Pal/Content/Pal/Blueprint`. This is where most of the Blueprints we'll be using live. Only if you want to edit more advanced things (DataAssets, some sound stuff, etc.), you may need to look at the other folders.

In this example, we will add a new Pal's Blueprint. Let's head to `Blueprint/Character/Monster/PalActorBP` and choose one Pal from the list we can use as a base. We will be using Anubis in this example, but any Pal can be used. 
>Note that only codenames are listed here. To find the actual Pal name you recognize, just google the codename or use [PalDB](https://paldb.cc/Pals).


![Screenshot of Anubis Folder](./assets/CreatingBlueprints/anubisBPfolder.jpg)

Inside a Pal's folder, we can find multiple Blueprints. When adding/editing something besides a Pal, you will need to find the correct Blueprint (it should almost always be a `BlueprintGeneratedClass`). Here, the correct Blueprint is always `BP_[PalCodeName]` with no added suffix, unless you want to copy a boss or skin.

### Saving the Asset
![Screenshot of BP_Anubis.uasset](./assets/CreatingBlueprints/anubisBPClass.jpg)

Now, we open our chosen Blueprint, in our case `BP_Anubis`. If you have it set up, Snooper may open - we don't need it, so just close it. We need the .uasset file that just opened up. Either copy it's contents (it's mostly basic json, so for formatting reasons you can edit it as that) or keep them open - it's time to head into Unreal.

## Unreal Editor/Palworld Modding Kit

### Creating our first Blueprint
![Create and Navigate to Blueprints](./assets/CreatingBlueprints/createBPFolder.gif)

The Palworld modding kit has many classes we can use. To create a new Class, head to your mod's folder(`/Content/Mods/[YourModName]`). Make sure you have your `ModActor` saved here.
Now, we need to create our main directory. Add a new folder, let's call it `Blueprints`, and navigate to it.

If we only want to add one Blueprint, there is little need for further folders, otherwise recreating the structure found in FModel (i.e. the game's structure) is recommended.
We could create our Blueprint now - it's a simple Blueprint Class - but we should add a parent, otherwise the game does not know where to hook into. The Palworld Modding Kit provides us with exactly that.

### Finding our Parent
![FModel entry on Super and SuperStruct](./assets/CreatingBlueprints/AnubisSuperStruct.jpg)

Now is the time to head back to FModel and find the parent used in-game. Under "Super", we can find exactly that. Under `"ObjectName": "BlueprintGeneratedClass'BP_MonsterBase_C'"`, we can find what we need. We can ignore "`BlueprintGeneratedClass`" as well as the "`_C`, as they are only appended on compilation. The "`BP_MonsterBase`" is our full name. Let's head back to Unreal and try to see if we can find MonsterBase.

> Alternatively, if we don't want to create something entirely new(e.g. a variant of Anubis, like Anubis Noct), we can also base our BP on another specific Blueprint. In this case, we should note the main BP name, i.e. BP_Anubis and use that as our Parent instead.


![Creating the Blueprint class and finding MonsterBase](./assets/CreatingBlueprints/createMonsterBaseBP.gif)

Head back into unreal and your Blueprints folder and right click to create a new Blueprint Class. In the Panel that pops up, expand "`All Classes`" and search for "`BP_MonsterBase`". Select it and press "`Select`" to create the Blueprint. Let's call it "NewPal". Double click to open it.

### Editing our new Blueprint

From now on, we can use the generated Blueprint we have opened in FModel as a reference.

#### Basics of Unreal
![UnrealEditorWindowDesc](./assets/CreatingBlueprints/unrealBPEditorOverview.jpg)

If you are already familiar with Unreal, you can skip this chapter.

![FModelAnubisComponentList](./assets/CreatingBlueprints/anubisComponentOverview.jpg)

On the left, we can find our Components. These are all the parts that make up our new Pal.
 >We can find an overview of these components in FModel under "Properties", close to the top. Further down, each individual component is listed under its name.

![PalActionComponent](./assets/CreatingBlueprints/AnubisPalActionComponent.jpg)

On the right, we can find the properties of the currently selected component. When opening a new Class, the main Parent's (Your whole Pal's) properties are listed here. To see component properties, click on the individual components on the left side.
>The values from our reference Blueprints are found further down in the generated Blueprint in FModel. You can find individual components listed by their type and name, for example PalActionComponent/ActionComponent, which handles basic Actions like steps. The names are equivalent to the names of the components in Unreal.


If you want to create something new, you may need to add a lot of values from the components of your reference blueprint. I personally recommend copying all of their values initially, then modifying what you need.

## Finalizing

Once you've copied and modified the values you need and want, you can export and try your mod. It may take some modifications for some blueprints to behave like you want them to, or it may work instantly - we are hooking into game functions and behaviors we cannot dissect, so some stuff will happen - but it is possible to fix. Look back at the reference, find the parent class and dissect it, look for scripts - all the links are there.

