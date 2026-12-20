## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,62|59,60|62,63]" attr[64,81|83,97|82,83|97,98]" open[0,99|1,4] text[99,101] attr[104,121|123,133|122,123|133,134]" open[101,135|102,103] attr[141,146|148,150|147,148|150,151]" attr[152,158|160,162|159,160|162,163]" open[135,165|136,140|163,164]/ close[165,169|167,168] text[169,171] attr[177,179|181,182|180,181|182,183]" attr[184,189|191,194|190,191|194,195]" attr[196,202|204,206|203,204|206,207]" attr[208,225|227,241|226,227|241,242]" open[171,243|172,176] attr[249,254|256,257|255,256|257,258]" attr[259,265|267,268|266,267|268,269]" open[243,271|244,248|269,270]/ close[271,278|273,277] text[278,280] attr[286,291|293,295|292,293|295,296]" attr[297,303|305,307|304,305|307,308]" attr[309,313|315,322|314,315|322,323]" open[280,325|281,285|323,324]/ text[325,326] close[326,332|328,331] text[332,333] end=333
```

## parses: tree

```
Document[0,333]
  childNodes: Element[0,332] name="svg" name[1,4] content[99,326] startTag[0,99] endTag[326,332]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,63] name="height" value="50" name[52,58] value[60,62]
    attributes[3]: Attribute[64,98] name="enable-background" value="new 0 0 100 50" name[64,81] value[83,97]
    childNodes[0]: Text[99,101] value="\n\t"
    childNodes[1]: Element[101,169] name="g" name[102,103] content[135,165] startTag[101,135] endTag[165,169]
      attributes: Attribute[104,134] name="enable-background" value="accumulate" name[104,121] value[123,133]
      childNodes: Element[135,165] name="rect" selfClosing name[136,140] content[165,165] startTag[135,165]
        attributes[0]: Attribute[141,151] name="width" value="10" name[141,146] value[148,150]
        attributes[1]: Attribute[152,163] name="height" value="10" name[152,158] value[160,162]
    childNodes[2]: Text[169,171] value="\n\t"
    childNodes[3]: Element[171,278] name="mask" name[172,176] content[243,271] startTag[171,243] endTag[271,278]
      attributes[0]: Attribute[177,183] name="id" value="m" name[177,179] value[181,182]
      attributes[1]: Attribute[184,195] name="width" value="100" name[184,189] value[191,194]
      attributes[2]: Attribute[196,207] name="height" value="50" name[196,202] value[204,206]
      attributes[3]: Attribute[208,242] name="enable-background" value="new 0 0 100 50" name[208,225] value[227,241]
      childNodes: Element[243,271] name="rect" selfClosing name[244,248] content[271,271] startTag[243,271]
        attributes[0]: Attribute[249,258] name="width" value="1" name[249,254] value[256,257]
        attributes[1]: Attribute[259,269] name="height" value="1" name[259,265] value[267,268]
    childNodes[4]: Text[278,280] value="\n\t"
    childNodes[5]: Element[280,325] name="rect" selfClosing name[281,285] content[325,325] startTag[280,325]
      attributes[0]: Attribute[286,296] name="width" value="10" name[286,291] value[293,295]
      attributes[1]: Attribute[297,308] name="height" value="10" name[297,303] value[305,307]
      attributes[2]: Attribute[309,323] name="mask" value="url(#m)" name[309,313] value[315,322]
    childNodes[6]: Text[325,326] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="100" height="50"
  enable-background="new 0 0 100 50"
>
	<g enable-background="accumulate"><rect width="10" height="10"/></g>
	<mask id="m" width="100" height="50" enable-background="new 0 0 100 50"><rect width="1" height="1"/></mask>
	<rect width="10" height="10" mask="url(#m)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg height="50" width="100" xmlns="http://www.w3.org/2000/svg"><rect height="10" width="10"/><mask height="50" width="100" id="m"><rect height="1" width="1"/></mask><rect height="10" width="10" mask="url(#m)"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" enable-background="new 0 0 100 50">
	<g enable-background="accumulate"><rect width="10" height="10"/></g>
	<mask id="m" width="100" height="50" enable-background="new 0 0 100 50"><rect width="1" height="1"/></mask>
	<rect width="10" height="10" mask="url(#m)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" enable-background="new 0 0 100 50">
	<g enable-background="accumulate"><rect width="10" height="10"/></g>
	<mask id="m" width="100" height="50" enable-background="new 0 0 100 50"><rect width="1" height="1"/></mask>
	<rect width="10" height="10" mask="url(#m)"/>
</svg>

```
