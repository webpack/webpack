## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,77] close[77,85|79,84] attr[91,96|98,99|97,98|99,100]" open[85,102|86,90|100,101]/ attr[108,113|115,116|114,115|116,117]" open[102,119|103,107|117,118]/ attr[125,130|132,133|131,132|133,134]" open[119,136|120,124|134,135]/ close[136,142|138,141] text[142,143] end=143
```

## parses: tree

```
Document[0,143]
  childNodes: Element[0,142] name="svg" name[1,4] content[40,136] startTag[0,40] endTag[136,142]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,85] name="style" name[41,46] content[47,77] startTag[40,47] endTag[77,85]
      childNodes: Text[47,77] value=".a{stroke-dasharray:1 2 3 4 5}"
    childNodes[1]: Element[85,102] name="rect" selfClosing name[86,90] content[102,102] startTag[85,102]
      attributes: Attribute[91,100] name="class" value="a" name[91,96] value[98,99]
    childNodes[2]: Element[102,119] name="rect" selfClosing name[103,107] content[119,119] startTag[102,119]
      attributes: Attribute[108,117] name="class" value="a" name[108,113] value[115,116]
    childNodes[3]: Element[119,136] name="rect" selfClosing name[120,124] content[136,136] startTag[119,136]
      attributes: Attribute[125,134] name="class" value="a" name[125,130] value[132,133]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{stroke-dasharray:1 2 3 4 5}</style><rect class="a"/><rect class="a"/><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{stroke-dasharray:1 2 3 4 5}</style><rect class="a"/><rect class="a"/><rect class="a"/></svg>
```
