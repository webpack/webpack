## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,48|41,46|46,47]/ close[48,54|50,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,54] name="svg" name[1,4] content[40,48] startTag[0,40] endTag[48,54]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,48] name="style" selfClosing name[41,46] content[48,48] startTag[40,48]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/></svg>
```
