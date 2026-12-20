## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] comment[63,95|67,92|63,67]<!-- text[95,98] attr[101,103|105,112|104,105|112,113]" open[98,114|99,100] text[114,119] attr[125,126|128,139|127,128|139,140]" open[119,143|120,124|141,142]/ text[143,148] attr[154,155|157,168|156,157|168,169]" open[148,170|149,153] close[170,177|172,176] text[177,180] close[180,184|182,183] text[184,185] close[185,191|187,190] text[191,192] end=192
```

## parses: tree

```
Document[0,192]
  childNodes: Element[0,191] name="svg" name[1,4] content[60,185] startTag[0,60] endTag[185,191]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 12 12" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Comment[63,95] value=" keep this comment shape "
    childNodes[2]: Text[95,98] value="\n  "
    childNodes[3]: Element[98,184] name="g" name[99,100] content[114,180] startTag[98,114] endTag[180,184]
      attributes: Attribute[101,113] name="id" value="layer-1" name[101,103] value[105,112]
      childNodes[0]: Text[114,119] value="\n    "
      childNodes[1]: Element[119,143] name="path" selfClosing name[120,124] content[143,143] startTag[119,143]
        attributes: Attribute[125,140] name="d" value="M1 1 L11 11" name[125,126] value[128,139]
      childNodes[2]: Text[143,148] value="\n    "
      childNodes[3]: Element[148,177] name="path" name[149,153] content[170,170] startTag[148,170] endTag[170,177]
        attributes: Attribute[154,169] name="d" value="M11 1 L1 11" name[154,155] value[157,168]
      childNodes[4]: Text[177,180] value="\n  "
    childNodes[4]: Text[184,185] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
  <!-- keep this comment shape -->
  <g id="layer-1">
    <path d="M1 1 L11 11"/>
    <path d="M11 1 L1 11"></path>
  </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
  
  <g id="layer-1">
    <path d="M1 1 L11 11"/>
    <path d="M11 1 L1 11"/>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
  <!-- keep this comment shape -->
  <g id="layer-1">
    <path d="M1 1 L11 11" />
    <path d="M11 1 L1 11"></path>
  </g>
</svg>

```
