## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,59] close[59,67|61,66] attr[73,78|80,108|79,80|108,109]" attr[110,113|115,125|114,115|125,126]" attr[127,131|133,138|132,133|138,139]" open[67,141|68,72|139,140]/ attr[147,152|154,155|153,154|155,156]" open[141,158|142,146|156,157]/ close[158,164|160,163] text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes: Element[0,164] name="svg" name[1,4] content[40,158] startTag[0,40] endTag[158,164]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,67] name="style" name[41,46] content[47,59] startTag[40,47] endTag[59,67]
      childNodes: Text[47,59] value=".a{fill:red}"
    childNodes[1]: Element[67,141] name="link" selfClosing name[68,72] content[141,141] startTag[67,141]
      attributes[0]: Attribute[73,109] name="xmlns" value="http://www.w3.org/1999/xhtml" name[73,78] value[80,108]
      attributes[1]: Attribute[110,126] name="rel" value="stylesheet" name[110,113] value[115,125]
      attributes[2]: Attribute[127,139] name="href" value="a.css" name[127,131] value[133,138]
    childNodes[2]: Element[141,158] name="rect" selfClosing name[142,146] content[158,158] startTag[141,158]
      attributes: Attribute[147,156] name="class" value="a" name[147,152] value[154,155]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><link xmlns="http://www.w3.org/1999/xhtml" rel="stylesheet" href="a.css"/><rect class="a"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{fill:red}</style><link xmlns="http://www.w3.org/1999/xhtml" rel="stylesheet" href="a.css"/><rect class="a"/></svg>
```
