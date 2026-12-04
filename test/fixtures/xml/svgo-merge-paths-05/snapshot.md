## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,53|46,47|53,54]" attr[55,61|63,69|62,63|69,70]" open[0,71|1,4] text[71,76] attr[79,83|85,92|84,85|92,93]" attr[94,103|105,112|104,105|112,113]" attr[114,120|122,129|121,122|129,130]" open[76,131|77,78] text[131,140] attr[143,155|157,161|156,157|161,162]" open[140,163|141,142] text[163,176] attr[182,183|185,627|184,185|627,628]" open[176,630|177,181|628,629]/ text[630,643] attr[649,650|652,706|651,652|706,707]" open[643,709|644,648|707,708]/ text[709,718] close[718,722|720,721] text[722,727] close[727,731|729,730] text[731,732] close[732,738|734,737] text[738,739] end=739
```

## parses: tree

```
Document[0,739]
  childNodes: Element[0,738] name="svg" name[1,4] content[71,732] startTag[0,71] endTag[732,738]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,54] name="width" value="499.25" name[40,45] value[47,53]
    attributes[2]: Attribute[55,70] name="height" value="732.44" name[55,61] value[63,69]
    childNodes[0]: Text[71,76] value="\n    "
    childNodes[1]: Element[76,731] name="g" name[77,78] content[131,727] startTag[76,131] endTag[727,731]
      attributes[0]: Attribute[79,93] name="fill" value="#ffe900" name[79,83] value[85,92]
      attributes[1]: Attribute[94,113] name="fill-rule" value="evenodd" name[94,103] value[105,112]
      attributes[2]: Attribute[114,130] name="stroke" value="#1b1918" name[114,120] value[122,129]
      childNodes[0]: Text[131,140] value="\n        "
      childNodes[1]: Element[140,722] name="g" name[141,142] content[163,718] startTag[140,163] endTag[718,722]
        attributes: Attribute[143,162] name="stroke-width" value="2.52" name[143,155] value[157,161]
        childNodes[0]: Text[163,176] value="\n            "
        childNodes[1]: Element[176,630] name="path" selfClosing name[177,181] content[630,630] startTag[176,630]
          attributes: Attribute[182,628] name="d" value="M373.27 534.98c-8.092-54.74-4.391-98.636 56.127-90.287 77.894 55.595-9.147 98.206-5.311 151.74 21.027 45.08 17.096 66.495-7.512 68.302-17.258 10.998-32.537 13.238-46.236 8.48-.246-1.867-.69-3.845-1.368-5.94l-19.752-40.751c44.709 19.982 82.483-.171 51.564-24.28zm32.16-40.207c-5.449-9.977 3.342-14.397 8.048-3.55 12.4 31.857 6.043 40.206-16.136 72.254l-1.911-2.463c11.558-13.292 20.249-27.75 21.334-39.194.899-9.481-5.973-16.736-11.335-27.048z" name[182,183] value[185,627]
        childNodes[2]: Text[630,643] value="\n            "
        childNodes[3]: Element[643,709] name="path" selfClosing name[644,648] content[709,709] startTag[643,709]
          attributes: Attribute[649,707] name="d" value="M407.72 580.04c40.745 49.516-3.991 92.385-40.977 82.64" name[649,650] value[652,706]
        childNodes[4]: Text[709,718] value="\n        "
      childNodes[2]: Text[722,727] value="\n    "
    childNodes[2]: Text[731,732] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="499.25" height="732.44">
    <g fill="#ffe900" fill-rule="evenodd" stroke="#1b1918">
        <g stroke-width="2.52">
            <path d="M373.27 534.98c-8.092-54.74-4.391-98.636 56.127-90.287 77.894 55.595-9.147 98.206-5.311 151.74 21.027 45.08 17.096 66.495-7.512 68.302-17.258 10.998-32.537 13.238-46.236 8.48-.246-1.867-.69-3.845-1.368-5.94l-19.752-40.751c44.709 19.982 82.483-.171 51.564-24.28zm32.16-40.207c-5.449-9.977 3.342-14.397 8.048-3.55 12.4 31.857 6.043 40.206-16.136 72.254l-1.911-2.463c11.558-13.292 20.249-27.75 21.334-39.194.899-9.481-5.973-16.736-11.335-27.048z"/>
            <path d="M407.72 580.04c40.745 49.516-3.991 92.385-40.977 82.64"/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="732.44" width="499.25" xmlns="http://www.w3.org/2000/svg"><g fill="#ffe900" fill-rule="evenodd" stroke="#1b1918" stroke-width="2.52"><path d="M373.27 534.98c-8.092-54.74-4.391-98.636 56.127-90.287 77.894 55.595-9.147 98.206-5.311 151.74 21.027 45.08 17.096 66.495-7.512 68.302-17.258 10.998-32.537 13.238-46.236 8.48-.246-1.867-.69-3.845-1.368-5.94l-19.752-40.751c44.709 19.982 82.483-.171 51.564-24.28zm32.16-40.207c-5.449-9.977 3.342-14.397 8.048-3.55 12.4 31.857 6.043 40.206-16.136 72.254l-1.911-2.463c11.558-13.292 20.249-27.75 21.334-39.194.899-9.481-5.973-16.736-11.335-27.048z"/><path d="M407.72 580.04c40.745 49.516-3.991 92.385-40.977 82.64"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
