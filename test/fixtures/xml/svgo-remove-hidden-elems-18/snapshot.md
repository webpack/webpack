## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,88] attr[91,93|95,112|94,95|112,113]" open[88,114|89,90] text[114,123] open[123,129|124,128] text[129,142] attr[148,150|152,161|151,152|161,162]" attr[163,164|166,185|165,166|185,186]" open[142,188|143,147|186,187]/ text[188,197] close[197,204|199,203] text[204,213] attr[218,228|230,240|229,230|240,241]" attr[242,244|246,249|245,246|249,250]" attr[251,255|257,261|256,257|261,262]" attr[263,270|272,281|271,272|281,282]" open[213,284|214,217|282,283]/ text[284,289] close[289,293|291,292] text[293,294] close[294,300|296,299] text[300,301] end=301
```

## parses: tree

```
Document[0,301]
  childNodes: Element[0,300] name="svg" name[1,4] content[83,294] startTag[0,83] endTag[294,300]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,88] value="\n    "
    childNodes[1]: Element[88,293] name="g" name[89,90] content[114,289] startTag[88,114] endTag[289,293]
      attributes: Attribute[91,113] name="id" value="test-body-content" name[91,93] value[95,112]
      childNodes[0]: Text[114,123] value="\n        "
      childNodes[1]: Element[123,204] name="defs" name[124,128] content[129,197] startTag[123,129] endTag[197,204]
        childNodes[0]: Text[129,142] value="\n            "
        childNodes[1]: Element[142,188] name="path" selfClosing name[143,147] content[188,188] startTag[142,188]
          attributes[0]: Attribute[148,162] name="id" value="reference" name[148,150] value[152,161]
          attributes[1]: Attribute[163,186] name="d" value="M240 1h239v358H240z" name[163,164] value[166,185]
        childNodes[2]: Text[188,197] value="\n        "
      childNodes[2]: Text[204,213] value="\n        "
      childNodes[3]: Element[213,284] name="use" selfClosing name[214,217] content[284,284] startTag[213,284]
        attributes[0]: Attribute[218,241] name="xlink:href" value="#reference" name[218,228] value[230,240]
        attributes[1]: Attribute[242,250] name="id" value="use" name[242,244] value[246,249]
        attributes[2]: Attribute[251,262] name="fill" value="gray" name[251,255] value[257,261]
        attributes[3]: Attribute[263,282] name="onclick" value="test(evt)" name[263,270] value[272,281]
      childNodes[4]: Text[284,289] value="\n    "
    childNodes[2]: Text[293,294] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g id="test-body-content">
        <defs>
            <path id="reference" d="M240 1h239v358H240z"/>
        </defs>
        <use xlink:href="#reference" id="use" fill="gray" onclick="test(evt)"/>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="test-body-content"><defs><path id="reference" d="M240 1h239v358H240z"/></defs><use id="use" fill="gray" onclick="test(evt)" xlink:href="#reference"/></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
