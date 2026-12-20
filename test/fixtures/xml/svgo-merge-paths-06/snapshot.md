## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,53|46,47|53,54]" attr[55,61|63,69|62,63|69,70]" attr[71,78|80,95|79,80|95,96]" open[0,97|1,4] text[97,102] attr[105,111|113,117|112,113|117,118]" attr[119,131|133,137|132,133|137,138]" open[102,139|103,104] text[139,148] attr[154,155|157,313|156,157|313,314]" attr[315,324|326,378|325,326|378,379]" open[148,381|149,153|379,380]/ text[381,390] attr[396,397|399,450|398,399|450,451]" attr[452,461|463,515|462,463|515,516]" open[390,518|391,395|516,517]/ text[518,527] attr[533,534|536,586|535,536|586,587]" attr[588,597|599,651|598,599|651,652]" open[527,654|528,532|652,653]/ text[654,663] attr[669,670|672,721|671,672|721,722]" attr[723,732|734,786|733,734|786,787]" open[663,789|664,668|787,788]/ text[789,798] attr[804,805|807,857|806,807|857,858]" attr[859,868|870,922|869,870|922,923]" open[798,925|799,803|923,924]/ text[925,930] close[930,934|932,933] text[934,935] close[935,941|937,940] text[941,942] end=942
```

## parses: tree

```
Document[0,942]
  childNodes: Element[0,941] name="svg" name[1,4] content[97,935] startTag[0,97] endTag[935,941]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,54] name="width" value="1221.3" name[40,45] value[47,53]
    attributes[2]: Attribute[55,70] name="height" value="1297.3" name[55,61] value[63,69]
    attributes[3]: Attribute[71,96] name="viewBox" value="0 0 1145 1216.2" name[71,78] value[80,95]
    childNodes[0]: Text[97,102] value="\n    "
    childNodes[1]: Element[102,934] name="g" name[103,104] content[139,930] startTag[102,139] endTag[930,934]
      attributes[0]: Attribute[105,118] name="stroke" value="gray" name[105,111] value[113,117]
      attributes[1]: Attribute[119,138] name="stroke-width" value="1.46" name[119,131] value[133,137]
      childNodes[0]: Text[139,148] value="\n        "
      childNodes[1]: Element[148,381] name="path" selfClosing name[149,153] content[381,381] startTag[148,381]
        attributes[0]: Attribute[154,314] name="d" value="M2236.1 787.25c6.625.191 11.52.01 11.828-2.044-8.189-9.2 8.854-46.86-11.828-48.722-17.83 3.99-6.438 26.66-11.828 48.722-.133 2.352 7.537 2.028 11.828 2.044z" name[154,155] value[157,313]
        attributes[1]: Attribute[315,379] name="transform" value="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)" name[315,324] value[326,378]
      childNodes[2]: Text[381,390] value="\n        "
      childNodes[3]: Element[390,518] name="path" selfClosing name[391,395] content[518,518] startTag[390,518]
        attributes[0]: Attribute[396,451] name="d" value="M2243.9 787.13c-7.561-19.76 6.33-43.05-7.817-50.642" name[396,397] value[399,450]
        attributes[1]: Attribute[452,516] name="transform" value="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)" name[452,461] value[463,515]
      childNodes[4]: Text[518,527] value="\n        "
      childNodes[5]: Element[527,654] name="path" selfClosing name[528,532] content[654,654] startTag[527,654]
        attributes[0]: Attribute[533,587] name="d" value="M2238.8 787.31c-4.873-19.48 2.772-37.1-2.667-50.82" name[533,534] value[536,586]
        attributes[1]: Attribute[588,652] name="transform" value="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)" name[588,597] value[599,651]
      childNodes[6]: Text[654,663] value="\n        "
      childNodes[7]: Element[663,789] name="path" selfClosing name[664,668] content[789,789] startTag[663,789]
        attributes[0]: Attribute[669,722] name="d" value="M2228.3 787.13c4.104-21.9-3.13-44.68 7.817-50.642" name[669,670] value[672,721]
        attributes[1]: Attribute[723,787] name="transform" value="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)" name[723,732] value[734,786]
      childNodes[8]: Text[789,798] value="\n        "
      childNodes[9]: Element[798,925] name="path" selfClosing name[799,803] content[925,925] startTag[798,925]
        attributes[0]: Attribute[804,858] name="d" value="M2233.4 787.31c-.692-5.383-1.098-39.17 2.667-50.82" name[804,805] value[807,857]
        attributes[1]: Attribute[859,923] name="transform" value="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)" name[859,868] value[870,922]
      childNodes[10]: Text[925,930] value="\n    "
    childNodes[2]: Text[934,935] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="1221.3" height="1297.3"
  viewBox="0 0 1145 1216.2"
>
    <g stroke="gray" stroke-width="1.46">
        <path
  d="M2236.1 787.25c6.625.191 11.52.01 11.828-2.044-8.189-9.2 8.854-46.86-11.828-48.722-17.83 3.99-6.438 26.66-11.828 48.722-.133 2.352 7.537 2.028 11.828 2.044z"
  transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"
/>
        <path
  d="M2243.9 787.13c-7.561-19.76 6.33-43.05-7.817-50.642"
  transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"
/>
        <path
  d="M2238.8 787.31c-4.873-19.48 2.772-37.1-2.667-50.82"
  transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"
/>
        <path
  d="M2228.3 787.13c4.104-21.9-3.13-44.68 7.817-50.642"
  transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"
/>
        <path
  d="M2233.4 787.31c-.692-5.383-1.098-39.17 2.667-50.82"
  transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"
/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg height="1297.3" viewBox="0 0 1145 1216.2" width="1221.3" xmlns="http://www.w3.org/2000/svg"><g stroke="gray" stroke-width="1.46" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"><path d="M2236.1 787.25c6.625.191 11.52.01 11.828-2.044-8.189-9.2 8.854-46.86-11.828-48.722-17.83 3.99-6.438 26.66-11.828 48.722-.133 2.352 7.537 2.028 11.828 2.044z"/><path d="M2243.9 787.13c-7.561-19.76 6.33-43.05-7.817-50.642"/><path d="M2238.8 787.31c-4.873-19.48 2.772-37.1-2.667-50.82"/><path d="M2228.3 787.13c4.104-21.9-3.13-44.68 7.817-50.642"/><path d="M2233.4 787.31c-.692-5.383-1.098-39.17 2.667-50.82"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1221.3" height="1297.3" viewBox="0 0 1145 1216.2">
    <g stroke="gray" stroke-width="1.46">
        <path d="M2236.1 787.25c6.625.191 11.52.01 11.828-2.044-8.189-9.2 8.854-46.86-11.828-48.722-17.83 3.99-6.438 26.66-11.828 48.722-.133 2.352 7.537 2.028 11.828 2.044z" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2243.9 787.13c-7.561-19.76 6.33-43.05-7.817-50.642" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2238.8 787.31c-4.873-19.48 2.772-37.1-2.667-50.82" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2228.3 787.13c4.104-21.9-3.13-44.68 7.817-50.642" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2233.4 787.31c-.692-5.383-1.098-39.17 2.667-50.82" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1221.3" height="1297.3" viewBox="0 0 1145 1216.2">
    <g stroke="gray" stroke-width="1.46">
        <path d="M2236.1 787.25c6.625.191 11.52.01 11.828-2.044-8.189-9.2 8.854-46.86-11.828-48.722-17.83 3.99-6.438 26.66-11.828 48.722-.133 2.352 7.537 2.028 11.828 2.044z" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2243.9 787.13c-7.561-19.76 6.33-43.05-7.817-50.642" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2238.8 787.31c-4.873-19.48 2.772-37.1-2.667-50.82" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2228.3 787.13c4.104-21.9-3.13-44.68 7.817-50.642" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
        <path d="M2233.4 787.31c-.692-5.383-1.098-39.17 2.667-50.82" transform="matrix(-.02646 -1.4538 -1.2888 .02985 1465.1 3284.4)"/>
    </g>
</svg>

```
