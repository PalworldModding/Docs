---
sidebar_position: 6
---

# Pal Custom Engine

Custom build of Unreal Engine 5.1 which is heavily modified towards modding Palworld.

## Features

- **Cooked Asset Support**: You can mount **Pal-Windows.pak** into the editor, allowing you to use the game's assets in your mods. You can basically view almost everything in the editor like models, textures, blueprints, maps, etc. *Note that the cooked assets are read-only, so you can't modify them directly, but you can use them as references or create new assets based on them.*

- **Smaller Size**: Uncompressed size is 7GB, compared to the vanilla Unreal Engine which is roughly 50GB. This makes it easier to download and install.

- **Better Support for Palworld**: Access to types like `EPalWazaID`, `EPalTribeID`, and other types that aren't accessible in the vanilla engine.

- **Modding Tools**: Includes tools and added features for modding. Currently only includes easier and faster packaging of mods, but more features will be added in the future.

## Changes

- Primary Asset Label has been modified to add `PakInstallDirectory`, `IoStoreInstallDirectory` and `Filename` properties which let you control the final name of the packaged files (.ucas, .utoc and .pak) and the directory your mod should be installed in. Meant to be used with **"Cook and Package"** utility. (See below)

- **"Cook and Package"** option has been added to the Folder Context Menu in Content Browser. Basically how it works is it treats each folder like a chunk (each selected folder is a separate mod), but without relying on chunking itself. If a `Primary Asset Label` is found within a folder, it will also include Collection Assets and Explicit Assets if specified. When you use this option, it also skips the entire compiling process for the game which makes the packaging process insanely fast compared to vanilla engine.

## Getting Started

This is meant to be a guide for using the features of the custom engine rather than a setup guide, so if you haven't already, follow the instructions in [Prerequisites](./prerequisites) and [Installation](./installation) to set up the engine first.

### Mounting Game Assets

To mount **Pal-Windows.pak** into the editor, follow these steps:

1. Open **Project Settings**.
2. Navigate to **Modding** section and click **Directories**.
3. In **Game Paks Directory**, set the path to your Palworld's Paks folder (where **Pal-Windows.pak** is located). e.g. `C:\Program Files (x86)\Steam\steamapps\common\Palworld\Palworld\Content\Paks`
4. Close **Project Settings**, navigate to **Tools** in the menu bar and click on **Generate Asset Registry**. You'll be asked to restart the editor, click **Yes**.

After restarting, you should be able to see the game's assets in the Content Browser. You will need to regenerate the Asset Registry whenever there's a game update.

:::warning
Remember that the loaded game assets are **read-only**, so you can't modify them!
:::

## Support

If you run into any issues, have questions or suggestions regarding the custom engine, feel free to **@okaetsu** over at the [Palworld Modding Community](https://discord.gg/qHTZNcvYsv) discord!