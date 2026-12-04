## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,43] open[43,49|44,48] text[49,54] attr[60,62|64,67|63,64|67,68]" attr[69,70|72,938|71,72|938,939]" open[54,941|55,59|939,940]/ text[941,944] close[944,951|946,950] text[951,954] attr[959,963|965,967|964,965|967,968]" attr[969,970|972,975|971,972|975,976]" attr[977,978|980,983|979,980|983,984]" open[954,986|955,958|984,985]/ text[986,989] attr[994,998|1000,1004|999,1000|1004,1005]" attr[1006,1007|1009,1012|1008,1009|1012,1013]" attr[1014,1015|1017,1020|1016,1017|1020,1021]" open[989,1023|990,993|1021,1022]/ text[1023,1024] close[1024,1030|1026,1029] text[1030,1031] end=1031
```

## parses: tree

```
Document[0,1031]
  childNodes: Element[0,1030] name="svg" name[1,4] content[40,1024] startTag[0,40] endTag[1024,1030]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,43] value="\n  "
    childNodes[1]: Element[43,951] name="defs" name[44,48] content[49,944] startTag[43,49] endTag[944,951]
      childNodes[0]: Text[49,54] value="\n    "
      childNodes[1]: Element[54,941] name="path" selfClosing name[55,59] content[941,941] startTag[54,941]
        attributes[0]: Attribute[60,68] name="id" value="uwu" name[60,62] value[64,67]
        attributes[1]: Attribute[69,939] name="d" value="M 2.046875 0 L 10.609375 0 C 12.40625 0 13.734375 -0.5 14.734375 -1.59375 C 15.671875 -2.578125 16.203125 -3.921875 16.203125 -5.40625 C 16.203125 -7.703125 15.15625 -9.078125 12.734375 -10.015625 C 14.484375 -10.8125 15.359375 -12.1875 15.359375 -14.140625 C 15.359375 -15.546875 14.84375 -16.75 13.859375 -17.625 C 12.84375 -18.53125 11.5625 -18.953125 9.75 -18.953125 L 2.046875 -18.953125 Z M 4.46875 -10.796875 L 4.46875 -16.828125 L 9.15625 -16.828125 C 10.5 -16.828125 11.265625 -16.640625 11.90625 -16.140625 C 12.578125 -15.625 12.953125 -14.84375 12.953125 -13.8125 C 12.953125 -12.765625 12.578125 -11.984375 11.90625 -11.46875 C 11.265625 -10.96875 10.5 -10.796875 9.15625 -10.796875 Z M 4.46875 -2.125 L 4.46875 -8.65625 L 10.375 -8.65625 C 12.5 -8.65625 13.78125 -7.4375 13.78125 -5.375 C 13.78125 -3.359375 12.5 -2.125 10.375 -2.125 Z M 4.46875 -2.125" name[69,70] value[72,938]
      childNodes[2]: Text[941,944] value="\n  "
    childNodes[2]: Text[951,954] value="\n  "
    childNodes[3]: Element[954,986] name="use" selfClosing name[955,958] content[986,986] startTag[954,986]
      attributes[0]: Attribute[959,968] name="href" value="#a" name[959,963] value[965,967]
      attributes[1]: Attribute[969,976] name="x" value="378" name[969,970] value[972,975]
      attributes[2]: Attribute[977,984] name="y" value="464" name[977,978] value[980,983]
    childNodes[4]: Text[986,989] value="\n  "
    childNodes[5]: Element[989,1023] name="use" selfClosing name[990,993] content[1023,1023] startTag[989,1023]
      attributes[0]: Attribute[994,1005] name="href" value="#uwu" name[994,998] value[1000,1004]
      attributes[1]: Attribute[1006,1013] name="x" value="385" name[1006,1007] value[1009,1012]
      attributes[2]: Attribute[1014,1021] name="y" value="464" name[1014,1015] value[1017,1020]
    childNodes[6]: Text[1023,1024] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <path id="uwu" d="M 2.046875 0 L 10.609375 0 C 12.40625 0 13.734375 -0.5 14.734375 -1.59375 C 15.671875 -2.578125 16.203125 -3.921875 16.203125 -5.40625 C 16.203125 -7.703125 15.15625 -9.078125 12.734375 -10.015625 C 14.484375 -10.8125 15.359375 -12.1875 15.359375 -14.140625 C 15.359375 -15.546875 14.84375 -16.75 13.859375 -17.625 C 12.84375 -18.53125 11.5625 -18.953125 9.75 -18.953125 L 2.046875 -18.953125 Z M 4.46875 -10.796875 L 4.46875 -16.828125 L 9.15625 -16.828125 C 10.5 -16.828125 11.265625 -16.640625 11.90625 -16.140625 C 12.578125 -15.625 12.953125 -14.84375 12.953125 -13.8125 C 12.953125 -12.765625 12.578125 -11.984375 11.90625 -11.46875 C 11.265625 -10.96875 10.5 -10.796875 9.15625 -10.796875 Z M 4.46875 -2.125 L 4.46875 -8.65625 L 10.375 -8.65625 C 12.5 -8.65625 13.78125 -7.4375 13.78125 -5.375 C 13.78125 -3.359375 12.5 -2.125 10.375 -2.125 Z M 4.46875 -2.125"/>
  </defs>
  <use href="#a" x="378" y="464"/>
  <use href="#uwu" x="385" y="464"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><path d="M2.046875 0h8.5625c1.796875 0 3.125-.5 4.125-1.59375.9375-.984375 1.46875-2.328125 1.46875-3.8125 0-2.296875-1.046875-3.671875-3.46875-4.609375 1.75-.796875 2.625-2.171875 2.625-4.125 0-1.40625-.515625-2.609375-1.5-3.484375-1.015625-.90625-2.296875-1.328125-4.109375-1.328125h-7.703125zm2.421875-10.796875v-6.03125h4.6875c1.34375 0 2.109375.1875 2.75.6875.671875.515625 1.046875 1.296875 1.046875 2.328125 0 1.046875-.375 1.828125-1.046875 2.34375-.640625.5-1.40625.671875-2.75.671875zm0 8.671875v-6.53125h5.90625c2.125 0 3.40625 1.21875 3.40625 3.28125 0 2.015625-1.28125 3.25-3.40625 3.25zm0 0" id="uwu"/></defs><use href="#a" x="378" y="464"/><use href="#uwu" x="385" y="464"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
