## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,84] close[84,92|86,91] text[92,97] open[97,100|98,99] text[100,109] attr[115,122|124,125|123,124|125,126]" attr[127,128|130,131|129,130|131,132]" attr[133,134|136,137|135,136|137,138]" attr[139,144|146,148|145,146|148,149]" attr[150,156|158,160|157,158|160,161]" open[109,164|110,114|162,163]/ text[164,173] attr[179,186|188,189|187,188|189,190]" attr[191,196|198,199|197,198|199,200]" attr[201,202|204,205|203,204|205,206]" attr[207,208|210,211|209,210|211,212]" attr[213,218|220,222|219,220|222,223]" attr[224,230|232,234|231,232|234,235]" open[173,238|174,178|236,237]/ text[238,243] close[243,247|245,246] text[247,248] close[248,254|250,253] text[254,255] end=255
```

## parses: tree

```
Document[0,255]
  childNodes: Element[0,254] name="svg" name[1,4] content[40,248] startTag[0,40] endTag[248,254]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,92] name="style" name[46,51] content[52,84] startTag[45,52] endTag[84,92]
      childNodes: Text[52,84] value="\n      .a { opacity: 0.5; }\n    "
    childNodes[2]: Text[92,97] value="\n    "
    childNodes[3]: Element[97,247] name="g" name[98,99] content[100,243] startTag[97,100] endTag[243,247]
      childNodes[0]: Text[100,109] value="\n        "
      childNodes[1]: Element[109,164] name="rect" selfClosing name[110,114] content[164,164] startTag[109,164]
        attributes[0]: Attribute[115,126] name="opacity" value="0" name[115,122] value[124,125]
        attributes[1]: Attribute[127,132] name="x" value="0" name[127,128] value[130,131]
        attributes[2]: Attribute[133,138] name="y" value="0" name[133,134] value[136,137]
        attributes[3]: Attribute[139,149] name="width" value="20" name[139,144] value[146,148]
        attributes[4]: Attribute[150,161] name="height" value="20" name[150,156] value[158,160]
      childNodes[2]: Text[164,173] value="\n        "
      childNodes[3]: Element[173,238] name="rect" selfClosing name[174,178] content[238,238] startTag[173,238]
        attributes[0]: Attribute[179,190] name="opacity" value="0" name[179,186] value[188,189]
        attributes[1]: Attribute[191,200] name="class" value="a" name[191,196] value[198,199]
        attributes[2]: Attribute[201,206] name="x" value="0" name[201,202] value[204,205]
        attributes[3]: Attribute[207,212] name="y" value="0" name[207,208] value[210,211]
        attributes[4]: Attribute[213,223] name="width" value="20" name[213,218] value[220,222]
        attributes[5]: Attribute[224,235] name="height" value="20" name[224,230] value[232,234]
      childNodes[4]: Text[238,243] value="\n    "
    childNodes[4]: Text[247,248] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
      .a { opacity: 0.5; }
    </style>
    <g>
        <rect opacity="0" x="0" y="0" width="20" height="20"/>
        <rect opacity="0" class="a" x="0" y="0" width="20" height="20"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{opacity:.5}</style><g><rect height="20" opacity="0" width="20" x="0" y="0"/><rect height="20" opacity="0" width="20" x="0" y="0" class="a"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
