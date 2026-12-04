## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] comment[47,60|56,57|47,56]<![CDATA[ close[60,68|62,67] close[68,74|70,73] end=74
```

## parses: tree

```
Document[0,74]
  childNodes: Element[0,74] name="svg" name[1,4] content[40,68] startTag[0,40] endTag[68,74]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,68] name="style" name[41,46] content[47,60] startTag[40,47] endTag[60,68]
      childNodes: Text[47,60] value=" "
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style> </style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style><![CDATA[ ]]></style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style><![CDATA[ ]]></style></svg>
```
