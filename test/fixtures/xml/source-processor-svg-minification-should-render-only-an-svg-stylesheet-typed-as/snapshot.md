## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,54|48,49|54,55]" open[0,56|1,4] open[56,62|57,61] text[62,63] close[63,70|65,69] attr[77,81|83,92|82,83|92,93]" open[70,94|71,76] text[94,97] close[97,105|99,104] attr[112,116|118,128|117,118|128,129]" open[105,130|106,111] text[130,141] close[141,149|143,148] attr[156,160|162,162|161,162|162,163]" open[149,164|150,155] text[164,167] close[167,175|169,174] open[175,184|176,183] text[184,187] close[187,197|189,196] attr[204,206|208,209|207,208|209,210]" open[197,211|198,203] text[211,222] close[222,230|224,229] close[230,236|232,235] end=236
```

## parses: tree

```
Document[0,236]
  childNodes: Element[0,236] name="svg" name[1,4] content[56,230] startTag[0,56] endTag[230,236]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,55] name="xmlns:p" value="urn:p" name[40,47] value[49,54]
    childNodes[0]: Element[56,70] name="text" name[57,61] content[62,63] startTag[56,62] endTag[63,70]
      childNodes: Text[62,63] value="a"
    childNodes[1]: Element[70,105] name="style" name[71,76] content[94,97] startTag[70,94] endTag[97,105]
      attributes: Attribute[77,93] name="type" value="text/less" name[77,81] value[83,92]
      childNodes: Text[94,97] value="a{}"
    childNodes[2]: Element[105,149] name="style" name[106,111] content[130,141] startTag[105,130] endTag[141,149]
      attributes: Attribute[112,129] name="type" value=" TEXT/CSS " name[112,116] value[118,128]
      childNodes: Text[130,141] value="a{fill:red}"
    childNodes[3]: Element[149,175] name="style" name[150,155] content[164,167] startTag[149,164] endTag[167,175]
      attributes: Attribute[156,163] name="type" name[156,160] value[162,162]
      childNodes: Text[164,167] value="b{}"
    childNodes[4]: Element[175,197] name="p:style" name[176,183] content[184,187] startTag[175,184] endTag[187,197]
      childNodes: Text[184,187] value="c{}"
    childNodes[5]: Element[197,230] name="style" name[198,203] content[211,222] startTag[197,211] endTag[222,230]
      attributes: Attribute[204,210] name="id" value="s" name[204,206] value[208,209]
      childNodes: Text[211,222] value="d{fill:red}"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:p"><text>a</text><style type="text/less">a{}</style><style type=" TEXT/CSS ">a{fill:red}</style><style type="">b{}</style><p:style>c{}</p:style><style id="s">d{fill:red}</style></svg>
```

## prints {"xml":true,"mode":"minify","removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:p"><text>a</text><style type="text/less">a{}</style><style type=" TEXT/CSS ">a{fill:red}</style><style type=""/><p:style>c{}</p:style><style id="s">d{fill:red}</style></svg>
```
