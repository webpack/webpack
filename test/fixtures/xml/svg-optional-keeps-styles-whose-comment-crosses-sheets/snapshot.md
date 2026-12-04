## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,62] close[62,70|64,69] open[70,77|71,76] text[77,94] close[94,102|96,101] attr[108,113|115,118|114,115|118,119]" attr[120,125|127,128|126,127|128,129]" attr[130,136|138,139|137,138|139,140]" open[102,142|103,107|140,141]/ close[142,148|144,147] text[148,149] end=149
```

## parses: tree

```
Document[0,149]
  childNodes: Element[0,148] name="svg" name[1,4] content[40,142] startTag[0,40] endTag[142,148]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,70] name="style" name[41,46] content[47,62] startTag[40,47] endTag[62,70]
      childNodes: Text[47,62] value=".a{fill:red;/*}"
    childNodes[1]: Element[70,102] name="style" name[71,76] content[77,94] startTag[70,77] endTag[94,102]
      childNodes: Text[77,94] value=".b{*/stroke:blue}"
    childNodes[2]: Element[102,142] name="rect" selfClosing name[103,107] content[142,142] startTag[102,142]
      attributes[0]: Attribute[108,119] name="class" value="a b" name[108,113] value[115,118]
      attributes[1]: Attribute[120,129] name="width" value="1" name[120,125] value[127,128]
      attributes[2]: Attribute[130,140] name="height" value="1" name[130,136] value[138,139]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red;/*}</style><style>.b{*/stroke:blue}</style><rect class="a b" width="1" height="1"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red;/*}</style><style>.b{*/stroke:blue}</style><rect class="a b" width="1" height="1"/></svg>
```
