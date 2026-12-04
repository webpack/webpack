## tokenizes: tokens

```
open[0,3|1,2] attr[6,8|9,10] open[3,11|4,5] attr[14,16|17,18] open[11,19|12,13] attr[22,24|25,26] open[19,27|20,21] open[27,30|28,29] open[30,38|31,37] attr[41,43|44,45] open[38,46|39,40] attr[49,51|52,53] open[46,54|47,48] text[54,55] close[55,59|57,58] close[59,63|61,62] close[63,72|65,71] close[72,76|74,75] close[76,80|78,79] close[80,84|82,83] close[84,88|86,87] close[88,92|90,91] open[92,95|93,94] attr[98,100|102,103|101,102|103,104]" open[95,105|96,97] attr[108,110|112,113|111,112|113,114]" open[105,115|106,107] attr[118,120|122,123|121,122|123,124]" open[115,125|116,117] open[125,128|126,127] text[128,129] close[129,133|131,132] close[133,137|135,136] close[137,141|139,140] close[141,145|143,144] close[145,149|147,148] end=149
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,92] name="p" name[1,2] content[3,88] startTag[0,3] endTag[88,92]
        childNodes: Element[3,88] name="b" name[4,5] content[11,84] startTag[3,11] endTag[84,88]
          attributes: Attribute[6,10] name="id" value="a" name[6,8] value[9,10]
          childNodes: Element[11,84] name="b" name[12,13] content[19,80] startTag[11,19] endTag[80,84]
            attributes: Attribute[14,18] name="id" value="a" name[14,16] value[17,18]
            childNodes: Element[19,80] name="b" name[20,21] content[27,76] startTag[19,27] endTag[76,80]
              attributes: Attribute[22,26] name="id" value="a" name[22,24] value[25,26]
              childNodes: Element[27,76] name="b" name[28,29] content[30,72] startTag[27,30] endTag[72,76]
                childNodes: Element[30,72] name="object" name[31,37] content[38,63] startTag[30,38] endTag[63,72]
                  childNodes: Element[38,63] name="b" name[39,40] content[46,59] startTag[38,46] endTag[59,63]
                    attributes: Attribute[41,45] name="id" value="a" name[41,43] value[44,45]
                    childNodes: Element[46,59] name="b" name[47,48] content[54,55] startTag[46,54] endTag[55,59]
                      attributes: Attribute[49,53] name="id" value="a" name[49,51] value[52,53]
                      childNodes: Text[54,55] value="X"
      childNodes[1]: Element[92,149] name="p" name[93,94] content[95,145] startTag[92,95] endTag[145,149]
        childNodes: Element[95,145] name="b" name[96,97] content[105,141] startTag[95,105] endTag[141,145]
          attributes: Attribute[98,104] name="id" value="a" name[98,100] value[102,103]
          childNodes: Element[105,141] name="b" name[106,107] content[115,137] startTag[105,115] endTag[137,141]
            attributes: Attribute[108,114] name="id" value="a" name[108,110] value[112,113]
            childNodes: Element[115,137] name="b" name[116,117] content[125,133] startTag[115,125] endTag[133,137]
              attributes: Attribute[118,124] name="id" value="a" name[118,120] value[122,123]
              childNodes: Element[125,133] name="b" name[126,127] content[128,129] startTag[125,128] endTag[129,133]
                childNodes: Text[128,129] value="Y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p><b id=a><b id=a><b id=a><b><object><b id=a><b id=a>X</b></b></object></b></b></b></b><p><b id=a><b id=a><b id=a><b>Y</b></b></b></b>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,92] name="p" name[1,2] content[3,88] startTag[0,3] endTag[88,92]
        childNodes: Element[3,88] name="b" name[4,5] content[11,84] startTag[3,11] endTag[84,88]
          attributes: Attribute[6,10] name="id" value="a" name[6,8] value[9,10]
          childNodes: Element[11,84] name="b" name[12,13] content[19,80] startTag[11,19] endTag[80,84]
            attributes: Attribute[14,18] name="id" value="a" name[14,16] value[17,18]
            childNodes: Element[19,80] name="b" name[20,21] content[27,76] startTag[19,27] endTag[76,80]
              attributes: Attribute[22,26] name="id" value="a" name[22,24] value[25,26]
              childNodes: Element[27,76] name="b" name[28,29] content[30,72] startTag[27,30] endTag[72,76]
                childNodes: Element[30,72] name="object" name[31,37] content[38,63] startTag[30,38] endTag[63,72]
                  childNodes: Element[38,63] name="b" name[39,40] content[46,59] startTag[38,46] endTag[59,63]
                    attributes: Attribute[41,45] name="id" value="a" name[41,43] value[44,45]
                    childNodes: Element[46,59] name="b" name[47,48] content[54,55] startTag[46,54] endTag[55,59]
                      attributes: Attribute[49,53] name="id" value="a" name[49,51] value[52,53]
                      childNodes: Text[54,55] value="X"
      childNodes[1]: Element[92,149] name="p" name[93,94] content[95,145] startTag[92,95] endTag[145,149]
        childNodes: Element[95,145] name="b" name[96,97] content[105,141] startTag[95,105] endTag[141,145]
          attributes: Attribute[98,104] name="id" value="a" name[98,100] value[102,103]
          childNodes: Element[105,141] name="b" name[106,107] content[115,137] startTag[105,115] endTag[137,141]
            attributes: Attribute[108,114] name="id" value="a" name[108,110] value[112,113]
            childNodes: Element[115,137] name="b" name[116,117] content[125,133] startTag[115,125] endTag[133,137]
              attributes: Attribute[118,124] name="id" value="a" name[118,120] value[122,123]
              childNodes: Element[125,133] name="b" name[126,127] content[128,129] startTag[125,128] endTag[129,133]
                childNodes: Text[128,129] value="Y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```
