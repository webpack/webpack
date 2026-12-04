## tokenizes: tokens

```
attr[7,14|16,42|15,16|42,43]" open[0,44|1,6] open[44,53|45,52] text[53,64] close[64,74|66,73] open[74,81|75,80] text[81,92] close[92,100|94,99] close[100,108|102,107] end=108
```

## parses: tree

```
Document[0,108]
  childNodes: Element[0,108] name="s:svg" name[1,6] content[44,100] startTag[0,44] endTag[100,108]
    attributes: Attribute[7,43] name="xmlns:s" value="http://www.w3.org/2000/svg" name[7,14] value[16,42]
    childNodes[0]: Element[44,74] name="s:style" name[45,52] content[53,64] startTag[44,53] endTag[64,74]
      childNodes: Text[53,64] value="a { b : c }"
    childNodes[1]: Element[74,100] name="style" name[75,80] content[81,92] startTag[74,81] endTag[92,100]
      childNodes: Text[81,92] value="d { e : f }"
```

## prints {"xml":true,"mode":"minify"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"><s:style>a { b : c }</s:style><style>d { e : f }</style></s:svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"><s:style>a{b:c}</s:style><style>d { e : f }</style></s:svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"><s:style>a { b : c }</s:style><style>d { e : f }</style></s:svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b : c }"
```
