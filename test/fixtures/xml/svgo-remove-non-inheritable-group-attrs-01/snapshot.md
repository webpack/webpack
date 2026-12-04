## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,53|55,59|54,55|59,60]" attr[61,70|72,83|71,72|83,84]" attr[85,94|96,106|95,96|106,107]" attr[108,115|117,121|116,117|121,122]" attr[123,130|132,135|131,132|135,136]" attr[137,147|149,156|148,149|156,157]" open[45,158|46,47] text[158,167] attr[173,174|176,188|175,176|188,189]" open[167,191|168,172|189,190]/ text[191,196] close[196,200|198,199] text[200,201] close[201,207|203,206] text[207,208] end=208
```

## parses: tree

```
Document[0,208]
  childNodes: Element[0,207] name="svg" name[1,4] content[40,201] startTag[0,40] endTag[201,207]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,200] name="g" name[46,47] content[158,196] startTag[45,158] endTag[196,200]
      attributes[0]: Attribute[48,60] name="class" value="test" name[48,53] value[55,59]
      attributes[1]: Attribute[61,84] name="clip-path" value="url(#clip1)" name[61,70] value[72,83]
      attributes[2]: Attribute[85,107] name="transform" value="rotate(45)" name[85,94] value[96,106]
      attributes[3]: Attribute[108,122] name="display" value="none" name[108,115] value[117,121]
      attributes[4]: Attribute[123,136] name="opacity" value="0.5" name[123,130] value[132,135]
      attributes[5]: Attribute[137,157] name="visibility" value="visible" name[137,147] value[149,156]
      childNodes[0]: Text[158,167] value="\n        "
      childNodes[1]: Element[167,191] name="path" selfClosing name[168,172] content[191,191] startTag[167,191]
        attributes: Attribute[173,189] name="d" value="M0 0 L 10 20" name[173,174] value[176,188]
      childNodes[2]: Text[191,196] value="\n    "
    childNodes[2]: Text[200,201] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g class="test" clip-path="url(#clip1)" transform="rotate(45)" display="none" opacity="0.5" visibility="visible">
        <path d="M0 0 L 10 20"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g class="test" clip-path="url(#clip1)" display="none" opacity=".5" transform="rotate(45)"><path d="M0 0l10 20"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
