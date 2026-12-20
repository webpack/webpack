## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] attr[29,30|32,33|31,32|33,34]" open[23,35|24,28] text[35,36] close[36,43|38,42] open[43,58|44,57] attr[63,68|70,74|69,70|74,75]" open[58,76|59,62] text[76,77] close[77,83|79,82] close[83,99|85,98] open[99,109|100,107|107,108]/ close[109,115|111,114] open[115,120|116,119] open[120,127|121,126] text[127,161] close[161,169|163,168] close[169,175|171,174] end=175
```

## parses: tree

```
Document[0,175]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,115] name="svg" svg name[1,4] content[23,109] startTag[0,23] endTag[109,115]
        attributes: Attribute[5,22] name="viewBox" value="0 0 8 8" name[5,12] value[14,21]
        childNodes[0]: Element[23,43] name="text" svg name[24,28] content[35,36] startTag[23,35] endTag[36,43]
          attributes: Attribute[29,34] name="x" value="1" name[29,30] value[32,33]
          childNodes: Text[35,36] value="a"
        childNodes[1]: Element[43,99] name="foreignObject" svg name[44,57] content[58,99] startTag[43,58]
          childNodes: Element[58,83] name="div" name[59,62] content[76,77] startTag[58,76] endTag[77,83]
            attributes: Attribute[63,75] name="class" value="a  b" name[63,68] value[70,74]
            childNodes: Text[76,77] value="x"
        childNodes[2]: Element[99,109] name="mything" svg selfClosing name[100,107] content[109,109] startTag[99,109]
      childNodes[1]: Element[115,175] name="svg" svg name[116,119] content[120,169] startTag[115,120] endTag[169,175]
        childNodes: Element[120,169] name="style" svg name[121,126] content[127,161] startTag[120,127] endTag[161,169]
          childNodes: Text[127,161] value=".a:after{content:\"</style>\"}"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg viewBox="0 0 8 8"
  ><text x="1">a</text
  ><foreignObject><div class="a b">x</div></foreignObject
  ><myThing /></svg
><svg><style>.a:after{content:"&lt;/style&gt;"}</style></svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 8 8"><text x=1>a</text><foreignObject><div class="a b">x</div></foreignObject><myThing/></svg><svg><style>.a:after{content:"&lt;/style>"}</style></svg>
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 8 8"><text x="1">a</text><foreignObject><div class="a  b">x</div></foreignObject><myThing/></svg><svg><style>.a:after{content:"&lt;/style&gt;"}</style></svg>
```
