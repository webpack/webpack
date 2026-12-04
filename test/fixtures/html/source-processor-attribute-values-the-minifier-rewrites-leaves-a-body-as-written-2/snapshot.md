## tokenizes: tokens

```
attr[3,8|10,15|9,10|15,16]' open[0,17|1,2] text[17,18] open[18,24|19,22|22,23]/ end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="p" name[1,2] content[17,24] startTag[0,17]
        attributes: Attribute[3,16] name="style" value="a : b" name[3,8] value[10,15]
        childNodes[0]: Text[17,18] value="x"
        childNodes[1]: Element[18,24] name="svg" svg name[19,22] content[24,24] startTag[18,24]
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style='a : b'>x<svg/>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"noAnswer"},"check":{"fixture":"printed"}}: code

```
<p style='a : b'>x<svg/>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"noAnswer"},"check":{"fixture":"printed"}}: check

```
{"asserted":["<p style='a : b'>x<svg/>"]}
```
