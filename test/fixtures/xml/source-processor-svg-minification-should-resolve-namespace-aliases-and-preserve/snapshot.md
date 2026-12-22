## tokenizes: tokens

```
attr[6,13|15,41|14,15|41,42]" open[0,43|1,5] text[43,44] open[44,51|45,50] text[51,52] open[52,57|53,56] text[57,58] close[58,64|60,63] attr[69,76|78,89|77,78|89,90]" open[64,91|65,68] text[91,92] attr[97,102|104,130|103,104|130,131]" open[92,132|93,96] text[132,133] open[133,136|134,135] text[136,137] close[137,141|139,140] text[141,142] close[142,148|144,147] text[148,149] close[149,155|151,154] open[155,158|156,157] text[158,159] close[159,163|161,162] open[163,168|164,167] text[168,169] close[169,175|171,174] text[175,176] close[176,184|178,183] text[184,185] close[185,192|187,191] end=192
```

## parses: tree

```
Document[0,192]
  childNodes: Element[0,192] name="root" name[1,5] content[43,185] startTag[0,43] endTag[185,192]
    attributes: Attribute[6,42] name="xmlns:s" value="http://www.w3.org/2000/svg" name[6,13] value[15,41]
    childNodes[0]: Text[43,44] value=" "
    childNodes[1]: Element[44,184] name="s:svg" name[45,50] content[51,176] startTag[44,51] endTag[176,184]
      childNodes[0]: Text[51,52] value=" "
      childNodes[1]: Element[52,64] name="s:g" name[53,56] content[57,58] startTag[52,57] endTag[58,64]
        childNodes: Text[57,58] value=" "
      childNodes[2]: Element[64,155] name="s:g" name[65,68] content[91,149] startTag[64,91] endTag[149,155]
        attributes: Attribute[69,90] name="xmlns:s" value="urn:foreign" name[69,76] value[78,89]
        childNodes[0]: Text[91,92] value=" "
        childNodes[1]: Element[92,148] name="svg" name[93,96] content[132,142] startTag[92,132] endTag[142,148]
          attributes: Attribute[97,131] name="xmlns" value="http://www.w3.org/2000/svg" name[97,102] value[104,130]
          childNodes[0]: Text[132,133] value=" "
          childNodes[1]: Element[133,141] name="g" name[134,135] content[136,137] startTag[133,136] endTag[137,141]
            childNodes: Text[136,137] value=" "
          childNodes[2]: Text[141,142] value=" "
        childNodes[2]: Text[148,149] value=" "
      childNodes[3]: Element[155,163] name="g" name[156,157] content[158,159] startTag[155,158] endTag[159,163]
        childNodes: Text[158,159] value=" "
      childNodes[4]: Element[163,175] name="s:g" name[164,167] content[168,169] startTag[163,168] endTag[169,175]
        childNodes: Text[168,169] value=" "
      childNodes[5]: Text[175,176] value=" "
    childNodes[2]: Text[184,185] value=" "
```

## prints {"mode":"beautify"}: code

```
<root xmlns:s="http://www.w3.org/2000/svg"> <s:svg> <s:g> </s:g><s:g xmlns:s="urn:foreign"> <svg xmlns="http://www.w3.org/2000/svg"> <g> </g> </svg> </s:g><g> </g><s:g> </s:g> </s:svg> </root>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<root xmlns:s="http://www.w3.org/2000/svg"> <s:svg><s:g/><s:g xmlns:s="urn:foreign"> <svg xmlns="http://www.w3.org/2000/svg"> <g> </g> </svg> </s:g><g> </g><s:g> </s:g></s:svg> </root>
```
