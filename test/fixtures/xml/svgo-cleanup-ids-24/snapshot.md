## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] attr[71,73|75,77|74,75|77,78]" attr[79,81|83,85|82,83|85,86]" open[63,87|64,70] text[87,92] attr[101,103|105,111|104,105|111,112]" attr[113,117|119,125|118,119|125,126]" attr[127,140|142,143|141,142|143,144]" attr[145,150|152,164|151,152|164,165]" attr[166,169|171,175|170,171|175,176]" attr[177,183|185,189|184,185|189,190]" open[92,192|93,100|190,191]/ text[192,195] close[195,204|197,203] text[204,207] attr[215,217|219,221|218,219|221,222]" attr[223,225|227,229|226,227|229,230]" open[207,231|208,214] text[231,236] attr[245,247|249,255|248,249|255,256]" attr[257,261|263,269|262,263|269,270]" attr[271,284|286,287|285,286|287,288]" attr[289,294|296,313|295,296|313,314]" attr[315,318|320,324|319,320|324,325]" attr[326,332|334,338|333,334|338,339]" open[236,341|237,244|339,340]/ text[341,344] close[344,353|346,352] text[353,354] close[354,360|356,359] text[360,361] end=361
```

## parses: tree

```
Document[0,361]
  childNodes: Element[0,360] name="svg" name[1,4] content[60,354] startTag[0,60] endTag[354,360]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 24 24" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,204] name="circle" name[64,70] content[87,195] startTag[63,87] endTag[195,204]
      attributes[0]: Attribute[71,78] name="cx" value="12" name[71,73] value[75,77]
      attributes[1]: Attribute[79,86] name="cy" value="12" name[79,81] value[83,85]
      childNodes[0]: Text[87,92] value="\n    "
      childNodes[1]: Element[92,192] name="animate" selfClosing name[93,100] content[192,192] startTag[92,192]
        attributes[0]: Attribute[101,112] name="id" value="thing1" name[101,103] value[105,111]
        attributes[1]: Attribute[113,126] name="fill" value="freeze" name[113,117] value[119,125]
        attributes[2]: Attribute[127,144] name="attributeName" value="r" name[127,140] value[142,143]
        attributes[3]: Attribute[145,165] name="begin" value="0;thing2.end" name[145,150] value[152,164]
        attributes[4]: Attribute[166,176] name="dur" value="1.2s" name[166,169] value[171,175]
        attributes[5]: Attribute[177,190] name="values" value="0;11" name[177,183] value[185,189]
      childNodes[2]: Text[192,195] value="\n  "
    childNodes[2]: Text[204,207] value="\n  "
    childNodes[3]: Element[207,353] name="circle" name[208,214] content[231,344] startTag[207,231] endTag[344,353]
      attributes[0]: Attribute[215,222] name="cx" value="12" name[215,217] value[219,221]
      attributes[1]: Attribute[223,230] name="cy" value="12" name[223,225] value[227,229]
      childNodes[0]: Text[231,236] value="\n    "
      childNodes[1]: Element[236,341] name="animate" selfClosing name[237,244] content[341,341] startTag[236,341]
        attributes[0]: Attribute[245,256] name="id" value="thing2" name[245,247] value[249,255]
        attributes[1]: Attribute[257,270] name="fill" value="freeze" name[257,261] value[263,269]
        attributes[2]: Attribute[271,288] name="attributeName" value="r" name[271,284] value[286,287]
        attributes[3]: Attribute[289,314] name="begin" value="thing1.begin+0.2s" name[289,294] value[296,313]
        attributes[4]: Attribute[315,325] name="dur" value="1.2s" name[315,318] value[320,324]
        attributes[5]: Attribute[326,339] name="values" value="0;11" name[326,332] value[334,338]
      childNodes[2]: Text[341,344] value="\n  "
    childNodes[4]: Text[353,354] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
  <circle cx="12" cy="12">
    <animate id="thing1" fill="freeze" attributeName="r" begin="0;thing2.end" dur="1.2s" values="0;11"/>
  </circle>
  <circle cx="12" cy="12">
    <animate id="thing2" fill="freeze" attributeName="r" begin="thing1.begin+0.2s" dur="1.2s" values="0;11"/>
  </circle>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12">
    <animate attributeName="r" begin="0;thing2.end" dur="1.2s" fill="freeze" id="thing1" values="0;11"/>
  </circle><circle cx="12" cy="12">
    <animate attributeName="r" begin="thing1.begin+0.2s" dur="1.2s" fill="freeze" id="thing2" values="0;11"/>
  </circle></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
