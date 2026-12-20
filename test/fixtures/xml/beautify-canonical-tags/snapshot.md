## tokenizes: tokens

```
attr[6,16|18,26|17,18|26,27]" open[0,28|1,5] text[28,31] attr[42,45|47,49|46,47|49,50]" attr[51,56|58,68|57,58|68,69]' open[31,71|32,41|69,70]/ text[71,74] attr[80,85|89,90|88,89|90,91]" attr[93,97|101,102|100,101|102,103]' open[74,106|75,79|104,105]/ text[106,109] attr[115,125|127,139|126,127|139,140]" open[109,142|110,114|140,141]/ text[142,145] open[145,153|146,151|151,152]/ text[153,156] open[156,165|157,162|163,164]/ text[165,166] close[166,173|168,172] text[173,174] end=174
```

## parses: tree

```
Document[0,174]
  childNodes: Element[0,173] name="root" name[1,5] content[28,166] startTag[0,28] endTag[166,173]
    attributes: Attribute[6,27] name="xmlns:code" value="urn:code" name[6,16] value[18,26]
    childNodes[0]: Text[28,31] value="\n  "
    childNodes[1]: Element[31,71] name="code:item" selfClosing name[32,41] content[71,71] startTag[31,71]
      attributes[0]: Attribute[42,50] name="key" value="a/" name[42,45] value[47,49]
      attributes[1]: Attribute[51,69] name="other" value="b \"quoted\"" name[51,56] value[58,68]
    childNodes[2]: Text[71,74] value="\n  "
    childNodes[3]: Element[74,106] name="item" selfClosing name[75,79] content[106,106] startTag[74,106]
      attributes[0]: Attribute[80,91] name="alpha" value="a" name[80,85] value[89,90]
      attributes[1]: Attribute[93,103] name="beta" value="b" name[93,97] value[101,102]
    childNodes[4]: Text[106,109] value="\n  "
    childNodes[5]: Element[109,142] name="item" selfClosing name[110,114] content[142,142] startTag[109,142]
      attributes: Attribute[115,140] name="data-lines" value="first second" name[115,125] value[127,139]
    childNodes[6]: Text[142,145] value="\n  "
    childNodes[7]: Element[145,153] name="plain" selfClosing name[146,151] content[153,153] startTag[145,153]
    childNodes[8]: Text[153,156] value="\n  "
    childNodes[9]: Element[156,165] name="plain" selfClosing name[157,162] content[165,165] startTag[156,165]
    childNodes[10]: Text[165,166] value="\n"
```

## prints {"mode":"beautify"}: code

```
<root xmlns:code="urn:code">
  <code:item key="a/" other='b "quoted"'/>
  <item alpha = "a" beta = 'b'/>
  <item data-lines="first
second"/>
  <plain/>
  <plain />
</root>
```

## prints {"mode":"minify"}: code

```
<root xmlns:code="urn:code">
  <code:item key="a/" other='b "quoted"'/>
  <item alpha="a" beta="b"/>
  <item data-lines="first second"/>
  <plain/>
  <plain/>
</root>
```

## prints {"mode":"beautify","printWidth":16,"tabWidth":4}: code

```
<root
    xmlns:code="urn:code"
>
  <code:item
    key="a/"
    other='b "quoted"'
/>
  <item
    alpha = "a"
    beta = 'b'
/>
  <item
    data-lines="first
second"
/>
  <plain/>
  <plain />
</root>
```

## prints {"mode":"copy"}: code

```
<root xmlns:code="urn:code">
  <code:item key="a/" other='b "quoted"'/>
  <item alpha = "a"  beta = 'b' />
  <item data-lines="first
second"/>
  <plain/>
  <plain />
</root>

```
