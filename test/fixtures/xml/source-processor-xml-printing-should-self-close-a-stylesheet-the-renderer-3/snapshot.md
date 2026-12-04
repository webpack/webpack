## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,58] close[58,66|60,65] close[66,72|68,71] end=72
```

## parses: tree

```
Document[0,72]
  childNodes: Element[0,72] name="svg" name[1,4] content[40,66] startTag[0,40] endTag[66,72]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,66] name="style" name[41,46] content[47,58] startTag[40,47] endTag[58,66]
      childNodes: Text[47,58] value="a { b : c }"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a{b:c}</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b : c }"
```
