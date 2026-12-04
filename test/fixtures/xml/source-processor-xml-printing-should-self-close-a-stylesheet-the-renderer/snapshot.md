## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,50] close[50,58|52,57] close[58,64|60,63] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,64] name="svg" name[1,4] content[40,58] startTag[0,40] endTag[58,64]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,58] name="style" name[41,46] content[47,50] startTag[40,47] endTag[50,58]
      childNodes: Text[47,50] value="a{}"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a{}</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a{}</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{}"
```
