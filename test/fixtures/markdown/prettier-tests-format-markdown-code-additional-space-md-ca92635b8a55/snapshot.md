## tokenizes: tokens

```
enter:list-ordered[0,628] enter:list-item[0,302] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,54] enter:data[3,45] exit:data[3,45] enter:code-text[45,53] enter:code-text-sequence[45,46] exit:code-text-sequence[45,46] enter:code-text-data[46,52] exit:code-text-data[46,52] enter:code-text-sequence[52,53] exit:code-text-sequence[52,53] exit:code-text[45,53] enter:data[53,54] exit:data[53,54] exit:chunk-text[3,54] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:chunk-text[59,128] enter:data[59,128] exit:data[59,128] exit:chunk-text[59,128] enter:chunk-text[132,137] enter:data[132,135] exit:data[132,135] enter:data[135,137] exit:data[135,137] exit:chunk-text[132,137] enter:chunk-text[141,190] enter:data[141,190] exit:data[141,190] exit:chunk-text[141,190] enter:chunk-text[194,201] enter:data[194,201] exit:data[194,201] exit:chunk-text[194,201] enter:chunk-text[205,230] enter:data[205,230] exit:data[205,230] exit:chunk-text[205,230] enter:chunk-text[234,237] enter:data[234,237] exit:data[234,237] exit:chunk-text[234,237] enter:chunk-text[241,246] enter:data[241,246] exit:data[241,246] exit:chunk-text[241,246] enter:chunk-text[250,301] enter:data[250,258] exit:data[250,258] enter:code-text[258,275] enter:code-text-sequence[258,259] exit:code-text-sequence[258,259] enter:code-text-data[259,274] exit:code-text-data[259,274] enter:code-text-sequence[274,275] exit:code-text-sequence[274,275] exit:code-text[258,275] enter:data[275,301] exit:data[275,301] exit:chunk-text[250,301] exit:list-item[0,302] enter:line-ending-blank[302,303] exit:line-ending-blank[302,303] enter:list-item[303,628] enter:list-item-prefix[303,305] enter:list-item-value[303,304] exit:list-item-value[303,304] enter:list-item-marker[304,305] exit:list-item-marker[304,305] exit:list-item-prefix[303,305] enter:chunk-text[306,325] enter:data[306,310] exit:data[306,310] enter:code-text[310,324] enter:code-text-sequence[310,311] exit:code-text-sequence[310,311] enter:code-text-data[311,323] exit:code-text-data[311,323] enter:code-text-sequence[323,324] exit:code-text-sequence[323,324] exit:code-text[310,324] enter:data[324,325] exit:data[324,325] exit:chunk-text[306,325] enter:chunk-text[329,340] enter:data[329,340] exit:data[329,340] exit:chunk-text[329,340] enter:chunk-text[344,481] enter:data[344,355] exit:data[344,355] enter:link[355,410] enter:label-link[355,361] enter:label-marker[355,356] exit:label-marker[355,356] enter:label-text[356,360] enter:chunk-text[356,360] enter:data[356,360] exit:data[356,360] exit:chunk-text[356,360] exit:label-text[356,360] enter:label-marker[360,361] exit:label-marker[360,361] exit:label-link[355,361] enter:resource[361,410] enter:resource-destination[362,409] exit:resource-destination[362,409] exit:resource[361,410] exit:link[355,410] enter:data[410,481] exit:data[410,481] exit:chunk-text[344,481] enter:line-ending-blank[482,483] exit:line-ending-blank[482,483] enter:chunk-text[486,492] enter:data[486,487] exit:data[486,487] enter:data[487,490] exit:data[487,490] enter:data[490,492] exit:data[490,492] exit:chunk-text[486,492] enter:chunk-text[496,509] enter:data[496,509] exit:data[496,509] exit:chunk-text[496,509] enter:chunk-text[513,517] enter:data[513,514] exit:data[513,514] enter:data[514,517] exit:data[514,517] exit:chunk-text[513,517] enter:chunk-text[521,591] enter:data[521,591] exit:data[521,591] exit:chunk-text[521,591] enter:chunk-text[595,601] enter:data[595,596] exit:data[595,596] enter:data[596,599] exit:data[596,599] enter:data[599,601] exit:data[599,601] exit:chunk-text[595,601] enter:chunk-text[605,620] enter:data[605,620] exit:data[605,620] exit:chunk-text[605,620] enter:chunk-text[624,628] enter:data[624,625] exit:data[624,625] enter:data[625,628] exit:data[625,628] exit:chunk-text[624,628] exit:list-item[303,628] exit:list-ordered[0,628] end=628
```

## parses: tree

```
Root[0,628]
  children: List[0,628] value=1 ordered spread
    children[0]: ListItem[0,302] spread
      children[0]: Paragraph[3,55]
        children[0]: Text[3,45] value="Fork the repo and create your branch from "
        children[1]: InlineCode[45,53] value="master"
        children[2]: Text[53,54] value="."
      children[1]: Paragraph[59,129]
        children: Text[59,128] value="Open terminal (e.g. Terminal, iTerm, Git Bash or Git Shell) and type:"
      children[2]: Code[132,238] name="sh" value="git clone https://github.com/<your_username>/jest\ncd jest\ngit checkout -b my_branch\n" lang[135,137]
      children[3]: Paragraph[241,302]
        children[0]: Text[241,246] value="Note:"
        children[1]: Text[246,247] value="\n"
        children[2]: Text[250,258] value="Replace "
        children[3]: InlineCode[258,275] value="<your_username>"
        children[4]: Text[275,301] value=" with your GitHub username"
    children[1]: ListItem[303,628] spread
      children[0]: Paragraph[306,482]
        children[0]: Text[306,310] value="Run "
        children[1]: InlineCode[310,324] value="yarn install"
        children[2]: Text[324,325] value="."
        children[3]: Text[325,326] value="\n"
        children[4]: Text[329,340] value="On Windows:"
        children[5]: Text[340,341] value="\n"
        children[6]: Text[344,355] value="To install "
        children[7]: Link[355,410] url[362,409]
          children: Text[356,360] value="Yarn"
        children[8]: Text[410,475] value=" on Windows you may need to download either node.js or Chocolatey"
        children[9]: Html[475,481] value="<br />"
      children[1]: Code[486,518] name="sh" value="yarn install\n" lang[490,492]
      children[2]: Paragraph[521,592]
        children: Text[522,591] value="To check your version of Yarn and ensure it's installed you can type:"
      children[3]: Code[595,628] name="sh" value="yarn --version\n" lang[599,601]
```

## prints {"mode":"beautify"}: code

````
1. Fork the repo and create your branch from `master`.
   
   Open terminal (e.g. Terminal, iTerm, Git Bash or Git Shell) and type:
   
   ```sh
   git clone https://github.com/<your_username>/jest
   cd jest
   git checkout -b my_branch
   ```
   
   Note:
   Replace `<your_username>` with your GitHub username

2. Run `yarn install`.
   On Windows:
   To install [Yarn](https://yarnpkg.com/en/docs/install#windows-tab) on Windows you may need to download either node.js or Chocolatey<br />
   
   ```sh
   yarn install
   ```
   
   To check your version of Yarn and ensure it's installed you can type:
   
   ```sh
   yarn --version
   ```
````

## prints {"mode":"copy"}: code

````
1. Fork the repo and create your branch from `master`.

   Open terminal (e.g. Terminal, iTerm, Git Bash or Git Shell) and type:
   ```sh
   git clone https://github.com/<your_username>/jest
   cd jest
   git checkout -b my_branch
   ```
   Note:
   Replace `<your_username>` with your GitHub username

3. Run `yarn install`.
   On Windows:
   To install [Yarn](https://yarnpkg.com/en/docs/install#windows-tab) on Windows you may need to download either node.js or Chocolatey<br />

    ```sh
    yarn install
    ```
    To check your version of Yarn and ensure it's installed you can type:
    ```sh
    yarn --version
    ```
````
