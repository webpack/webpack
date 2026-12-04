## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,48] comment[48,58|57,58|48,57]<![CDATA[ end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,58] name="svg" name[1,4] content[40,58] startTag[0,40]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,58] name="style" name[41,46] content[47,58] startTag[40,47]
      childNodes: Text[47,58] value="\n\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>

</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>

</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>

</style></svg>
```
