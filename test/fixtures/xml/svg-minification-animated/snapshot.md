## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,43] attr[49,51|53,61|52,53|61,62]" attr[63,64|66,98|65,66|98,99]" attr[100,104|106,110|105,106|110,111]" attr[112,118|120,125|119,120|125,126]" open[43,128|44,48|126,127]/ text[128,131] attr[140,144|146,155|145,146|155,156]" attr[157,170|172,173|171,172|173,174]" attr[175,177|179,202|178,179|202,203]" attr[204,207|209,211|208,209|211,212]" open[131,214|132,139|212,213]/ text[214,215] close[215,221|217,220] text[221,222] end=222
```

## parses: tree

```
Document[0,222]
  childNodes: Element[0,221] name="svg" name[1,4] content[40,215] startTag[0,40] endTag[215,221]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,43] value="\n  "
    childNodes[1]: Element[43,128] name="path" selfClosing name[44,48] content[128,128] startTag[43,128]
      attributes[0]: Attribute[49,62] name="id" value="animated" name[49,51] value[53,61]
      attributes[1]: Attribute[63,99] name="d" value="M010 020L010 030L040 030l000 010" name[63,64] value[66,98]
      attributes[2]: Attribute[100,111] name="fill" value="none" name[100,104] value[106,110]
      attributes[3]: Attribute[112,126] name="stroke" value="black" name[112,118] value[120,125]
    childNodes[2]: Text[128,131] value="\n  "
    childNodes[3]: Element[131,214] name="animate" selfClosing name[132,139] content[214,214] startTag[131,214]
      attributes[0]: Attribute[140,156] name="href" value="#animated" name[140,144] value[146,155]
      attributes[1]: Attribute[157,174] name="attributeName" value="d" name[157,170] value[172,173]
      attributes[2]: Attribute[175,203] name="to" value="M10 20L20 50L40 50l0 10" name[175,177] value[179,202]
      attributes[3]: Attribute[204,212] name="dur" value="2s" name[204,207] value[209,211]
    childNodes[4]: Text[214,215] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path
  id="animated" d="M010 020L010 030L040 030l000 010" fill="none" stroke="black"
/>
  <animate
  href="#animated" attributeName="d" to="M10 20L20 50L40 50l0 10" dur="2s"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path id="animated" d="M010 020L010 030L040 030l000 010" fill="none" stroke="black"/>
  <animate href="#animated" attributeName="d" to="M10 20L20 50L40 50l0 10" dur="2s"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path id="animated" d="M010 020L010 030L040 030l000 010" fill="none" stroke="black"/>
  <animate href="#animated" attributeName="d" to="M10 20L20 50L40 50l0 10" dur="2s"/>
</svg>

```
