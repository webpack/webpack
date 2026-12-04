## tokenizes: tokens

```
open[0,7|1,6] text[7,24] close[24,32|26,31] attr[35,40|42,47|41,42|47,48]' open[32,49|33,34] text[49,50] end=50
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,32] name="style" name[1,6] content[7,24] startTag[0,7] endTag[24,32]
        childNodes: Text[7,24] value="a { color : red }"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[32,50] name="p" name[33,34] content[49,50] startTag[32,49]
        attributes: Attribute[35,48] name="style" value="a : b" name[35,40] value[42,47]
        childNodes: Text[49,50] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>a { color : red }</style><p style='a : b'>x
```

## prints {"mode":"minify","embeddedAnswers":{"fixture":"noAnswer"},"check":{"fixture":"printed"}}: code

```
<style>a { color : red }</style><p style='a : b'>x
```

## prints {"mode":"minify","embeddedAnswers":{"fixture":"noAnswer"},"check":{"fixture":"printed"}}: check

```
{"asserted":["<style>a { color : red }</style><p style='a : b'>x"]}
```
