## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,52|54,211|53,54|211,212]" open[40,214|41,42|212,213]/ close[214,220|216,219] end=220
```

## parses: tree

```
Document[0,220]
  childNodes: Element[0,220] name="svg" name[1,4] content[40,214] startTag[0,40] endTag[214,220]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,214] name="g" selfClosing name[41,42] content[214,214] startTag[40,214]
      attributes: Attribute[43,212] name="transform" value=" matrix(+001.00, 000.00, 000.00, 001.00, 010.00, -000.00), translate(+001.00e+02, 002.00) scale(001.00) rotate(090.00, 000, 000) skewX(001.00)skewY(-001.00) " name[43,52] value[54,211]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g
  transform=" matrix(+001.00, 000.00, 000.00, 001.00, 010.00, -000.00), translate(+001.00e+02, 002.00) scale(001.00) rotate(090.00, 000, 000) skewX(001.00)skewY(-001.00) "
/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform=" matrix(+001.00, 000.00, 000.00, 001.00, 010.00, -000.00), translate(+001.00e+02, 002.00) scale(001.00) rotate(090.00, 000, 000) skewX(001.00)skewY(-001.00) "/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform=" matrix(+001.00, 000.00, 000.00, 001.00, 010.00, -000.00), translate(+001.00e+02, 002.00) scale(001.00) rotate(090.00, 000, 000) skewX(001.00)skewY(-001.00) "/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(110 2) rotate(90) skewX(1) skewY(-1)"/></svg>
```
