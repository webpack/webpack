## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,59|48,49|59,60]" attr[61,66|68,74|67,68|74,75]" open[0,76|1,4] open[76,83|77,82] text[83,105] close[105,113|107,112] attr[119,120|122,129|121,122|129,130]" attr[131,136|138,151|137,138|151,152]" open[113,154|114,118|152,153]/ close[154,160|156,159] end=160
```

## parses: tree

```
Document[0,160]
  childNodes: Element[0,160] name="svg" name[1,4] content[76,154] startTag[0,76] endTag[154,160]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,60] name="xmlns:p" value="urn:unused" name[40,47] value[49,59]
    attributes[2]: Attribute[61,75] name="width" value="001.00" name[61,66] value[68,74]
    childNodes[0]: Element[76,113] name="style" name[77,82] content[83,105] startTag[76,83] endTag[105,113]
      childNodes: Text[83,105] value="rect { fill: #ff0000 }"
    childNodes[1]: Element[113,154] name="rect" selfClosing name[114,118] content[154,154] startTag[113,154]
      attributes[0]: Attribute[119,130] name="x" value="000.500" name[119,120] value[122,129]
      attributes[1]: Attribute[131,152] name="style" value="fill: #ff0000" name[131,136] value[138,151]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:unused" width="001.00"><style>rect { fill: #ff0000 }</style><rect x="000.500" style="fill: #ff0000"/></svg>
```

## prints {"xml":true,"mode":"minify","shortenSvgNumbers":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1"><style>rect{fill:red}</style><rect x=".5" style="fill:red"/></svg>
```

## prints {"print":"processAsync","xml":true,"mode":"minify","shortenSvgNumbers":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="1"><style>rect{fill:red}</style><rect x=".5" style="fill:red"/></svg>
```

## prints {"xml":false,"mode":"minify","shortenSvgNumbers":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns=http://www.w3.org/2000/svg xmlns:p=urn:unused width=1><style>rect{fill:red}</style><rect x=.5 style=fill:red /></svg>
```
