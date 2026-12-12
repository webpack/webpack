## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,86] open[86,92|87,91] text[92,97] attr[103,105|107,108|106,107|108,109]" attr[110,111|113,123|112,113|123,124]" open[97,127|98,102|125,126]/ text[127,130] close[130,137|132,136] text[137,140] attr[145,155|157,159|156,157|159,160]" open[140,163|141,144|161,162]/ text[163,166] attr[181,186|188,190|187,188|190,191]" attr[192,198|200,202|199,200|202,203]" open[166,204|167,180] text[204,209] attr[220,231|233,261|232,233|261,262]" open[209,263|210,219] text[263,268] close[268,280|270,279] text[280,283] close[283,299|285,298] text[299,300] close[300,306|302,305] text[306,307] end=307
```

## parses: tree

```
Document[0,307]
  childNodes: Element[0,306] name="svg" name[1,4] content[83,300] startTag[0,83] endTag[300,306]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,86] value="\n  "
    childNodes[1]: Element[86,137] name="defs" name[87,91] content[92,130] startTag[86,92] endTag[130,137]
      childNodes[0]: Text[92,97] value="\n    "
      childNodes[1]: Element[97,127] name="path" selfClosing name[98,102] content[127,127] startTag[97,127]
        attributes[0]: Attribute[103,109] name="id" value="p" name[103,105] value[107,108]
        attributes[1]: Attribute[110,124] name="d" value="M0 0 L10 0" name[110,111] value[113,123]
      childNodes[2]: Text[127,130] value="\n  "
    childNodes[2]: Text[137,140] value="\n  "
    childNodes[3]: Element[140,163] name="use" selfClosing name[141,144] content[163,163] startTag[140,163]
      attributes: Attribute[145,160] name="xlink:href" value="#p" name[145,155] value[157,159]
    childNodes[4]: Text[163,166] value="\n  "
    childNodes[5]: Element[166,299] name="foreignObject" name[167,180] content[204,283] startTag[166,204] endTag[283,299]
      attributes[0]: Attribute[181,191] name="width" value="10" name[181,186] value[188,190]
      attributes[1]: Attribute[192,203] name="height" value="10" name[192,198] value[200,202]
      childNodes[0]: Text[204,209] value="\n    "
      childNodes[1]: Element[209,280] name="xhtml:div" name[210,219] content[263,268] startTag[209,263] endTag[268,280]
        attributes: Attribute[220,262] name="xmlns:xhtml" value="http://www.w3.org/1999/xhtml" name[220,231] value[233,261]
        childNodes: Text[263,268] value="hello"
      childNodes[2]: Text[280,283] value="\n  "
    childNodes[6]: Text[299,300] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <defs>
    <path id="p" d="M0 0 L10 0"/>
  </defs>
  <use xlink:href="#p"/>
  <foreignObject width="10" height="10">
    <xhtml:div xmlns:xhtml="http://www.w3.org/1999/xhtml">hello</xhtml:div>
  </foreignObject>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <path id="p" d="M0 0 L10 0"/>
  </defs>
  <use xlink:href="#p"/>
  <foreignObject width="10" height="10">
    <xhtml:div xmlns:xhtml="http://www.w3.org/1999/xhtml">hello</xhtml:div>
  </foreignObject>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <path id="p" d="M0 0 L10 0" />
  </defs>
  <use xlink:href="#p" />
  <foreignObject width="10" height="10">
    <xhtml:div xmlns:xhtml="http://www.w3.org/1999/xhtml">hello</xhtml:div>
  </foreignObject>
</svg>

```
