## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[45,50|52,55|51,52|55,56]" open[42,57|43,44] text[57,60] attr[63,68|70,77|69,70|77,78]" attr[79,83|85,89|84,85|89,90]" attr[91,97|99,103|98,99|103,104]" open[60,105|61,62] text[105,109] attr[117,119|121,124|120,121|124,125]" attr[126,128|130,132|129,130|132,133]" attr[134,135|137,139|136,137|139,140]" attr[141,145|147,159|146,147|159,160]" open[109,162|110,116|160,161]/ text[162,166] attr[174,176|178,181|177,178|181,182]" attr[183,185|187,189|186,187|189,190]" attr[191,192|194,196|193,194|196,197]" attr[198,204|206,218|205,206|218,219]" attr[220,232|234,235|233,234|235,236]" open[166,238|167,173|236,237]/ text[238,241] close[241,245|243,244] text[245,247] close[247,251|249,250] text[251,252] close[252,258|254,257] text[258,259] end=259
```

## parses: tree

```
Document[0,259]
  childNodes: Element[0,258] name="svg" name[1,4] content[40,252] startTag[0,40] endTag[252,258]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,251] name="g" name[43,44] content[57,247] startTag[42,57] endTag[247,251]
      attributes: Attribute[45,56] name="color" value="red" name[45,50] value[52,55]
      childNodes[0]: Text[57,60] value="\n\t\t"
      childNodes[1]: Element[60,245] name="g" name[61,62] content[105,241] startTag[60,105] endTag[241,245]
        attributes[0]: Attribute[63,78] name="color" value="inherit" name[63,68] value[70,77]
        attributes[1]: Attribute[79,90] name="fill" value="none" name[79,83] value[85,89]
        attributes[2]: Attribute[91,104] name="stroke" value="none" name[91,97] value[99,103]
        childNodes[0]: Text[105,109] value="\n\t\t\t"
        childNodes[1]: Element[109,162] name="circle" selfClosing name[110,116] content[162,162] startTag[109,162]
          attributes[0]: Attribute[117,125] name="cx" value="130" name[117,119] value[121,124]
          attributes[1]: Attribute[126,133] name="cy" value="80" name[126,128] value[130,132]
          attributes[2]: Attribute[134,140] name="r" value="60" name[134,135] value[137,139]
          attributes[3]: Attribute[141,160] name="fill" value="currentColor" name[141,145] value[147,159]
        childNodes[2]: Text[162,166] value="\n\t\t\t"
        childNodes[3]: Element[166,238] name="circle" selfClosing name[167,173] content[238,238] startTag[166,238]
          attributes[0]: Attribute[174,182] name="cx" value="350" name[174,176] value[178,181]
          attributes[1]: Attribute[183,190] name="cy" value="80" name[183,185] value[187,189]
          attributes[2]: Attribute[191,197] name="r" value="60" name[191,192] value[194,196]
          attributes[3]: Attribute[198,219] name="stroke" value="currentColor" name[198,204] value[206,218]
          attributes[4]: Attribute[220,236] name="stroke-width" value="4" name[220,232] value[234,235]
        childNodes[4]: Text[238,241] value="\n\t\t"
      childNodes[2]: Text[245,247] value="\n\t"
    childNodes[2]: Text[251,252] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<g color="red">
		<g color="inherit" fill="none" stroke="none">
			<circle cx="130" cy="80" r="60" fill="currentColor"/>
			<circle cx="350" cy="80" r="60" stroke="currentColor" stroke-width="4"/>
		</g>
	</g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g color="red"><g fill="none"><circle cx="130" cy="80" fill="currentColor" r="60"/><circle cx="350" cy="80" r="60" stroke="currentColor" stroke-width="4"/></g></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
