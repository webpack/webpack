## tokenizes: tokens

```
open[0,3|1,2] attr[6,8|9,10] open[3,11|4,5] attr[14,16|17,18] open[11,19|12,13] attr[22,24|25,26] open[19,27|20,21] open[27,30|28,29] open[30,38|31,37] attr[41,43|44,45] open[38,46|39,40] attr[49,51|52,53] open[46,54|47,48] text[54,55] close[55,64|57,63] open[64,67|65,66] text[67,68] end=68
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,64] name="p" name[1,2] content[3,64] startTag[0,3]
        childNodes: Element[3,64] name="b" name[4,5] content[11,64] startTag[3,11]
          attributes: Attribute[6,10] name="id" value="a" name[6,8] value[9,10]
          childNodes: Element[11,64] name="b" name[12,13] content[19,64] startTag[11,19]
            attributes: Attribute[14,18] name="id" value="a" name[14,16] value[17,18]
            childNodes: Element[19,64] name="b" name[20,21] content[27,64] startTag[19,27]
              attributes: Attribute[22,26] name="id" value="a" name[22,24] value[25,26]
              childNodes: Element[27,64] name="b" name[28,29] content[30,64] startTag[27,30]
                childNodes: Element[30,64] name="object" name[31,37] content[38,55] startTag[30,38] endTag[55,64]
                  childNodes: Element[38,55] name="b" name[39,40] content[46,55] startTag[38,46]
                    attributes: Attribute[41,45] name="id" value="a" name[41,43] value[44,45]
                    childNodes: Element[46,55] name="b" name[47,48] content[54,55] startTag[46,54]
                      attributes: Attribute[49,53] name="id" value="a" name[49,51] value[52,53]
                      childNodes: Text[54,55] value="X"
      childNodes[1]: Element[64,68] name="p" name[65,66] content[67,68] startTag[64,67]
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="id" value="a"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="id" value="a"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="id" value="a"
              childNodes: Element[0,0] name="b"
                childNodes: Text[67,68] value="Y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[55,64]:end-tag-too-early warning[64,67]:unexpected-end-tag warning[68,68]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><b id=a><b id=a><b id=a><b><object><b id=a><b id=a>X</b></b></object></b></b></b></b><p><b id=a><b id=a><b id=a><b>Y</b></b></b></b>
```

## prints {"mode":"beautify"}: code

```
<p><b id=a><b id=a><b id=a><b><object><b id=a><b id=a>X</b></b></object></b></b></b></b></p><p><b id="a"><b id="a"><b id="a"><b>Y</b></b></b></b></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,64] name="p" name[1,2] content[3,64] startTag[0,3]
        childNodes: Element[3,64] name="b" name[4,5] content[11,64] startTag[3,11]
          attributes: Attribute[6,10] name="id" value="a" name[6,8] value[9,10]
          childNodes: Element[11,64] name="b" name[12,13] content[19,64] startTag[11,19]
            attributes: Attribute[14,18] name="id" value="a" name[14,16] value[17,18]
            childNodes: Element[19,64] name="b" name[20,21] content[27,64] startTag[19,27]
              attributes: Attribute[22,26] name="id" value="a" name[22,24] value[25,26]
              childNodes: Element[27,64] name="b" name[28,29] content[30,64] startTag[27,30]
                childNodes: Element[30,64] name="object" name[31,37] content[38,55] startTag[30,38] endTag[55,64]
                  childNodes: Element[38,55] name="b" name[39,40] content[46,55] startTag[38,46]
                    attributes: Attribute[41,45] name="id" value="a" name[41,43] value[44,45]
                    childNodes: Element[46,55] name="b" name[47,48] content[54,55] startTag[46,54]
                      attributes: Attribute[49,53] name="id" value="a" name[49,51] value[52,53]
                      childNodes: Text[54,55] value="X"
      childNodes[1]: Element[64,68] name="p" name[65,66] content[67,68] startTag[64,67]
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="id" value="a"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="id" value="a"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="id" value="a"
              childNodes: Element[0,0] name="b"
                childNodes: Text[67,68] value="Y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[55,64]:end-tag-too-early warning[64,67]:unexpected-end-tag warning[68,68]:expected-closing-tag-but-got-eof
```
