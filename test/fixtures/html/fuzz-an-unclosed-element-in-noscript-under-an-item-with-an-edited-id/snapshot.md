## tokenizes: tokens

```
open[0,4|1,3] attr[8,10|12,13|11,12|13,14]" open[4,15|5,7] open[15,25|16,24] open[25,28|26,27] text[28,32] close[32,43|34,42] close[43,48|45,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="ul" name[1,3] content[4,43] startTag[0,4] endTag[43,48]
        childNodes: Element[4,43] name="li" name[5,7] content[15,43] startTag[4,15]
          attributes: Attribute[8,14] name="id" value="a" name[8,10] value[12,13]
          childNodes: Element[15,43] name="noscript" name[16,24] content[25,32] startTag[15,25] endTag[32,43]
            childNodes: Element[25,43] name="p" name[26,27] content[28,43] startTag[25,28]
              childNodes: Text[28,32] value="text"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[32,43]:unexpected-end-tag warning[43,48]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<ul><li id="a"><noscript><p>text</noscript></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li id=a><noscript><p>text</noscript></ul>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"li","do":"setValue","args":["b",{"node":"attributes"}]}]}}: code

```
<ul><li id="b"><noscript><p>text</noscript></li></ul>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"li","do":"setValue","args":["b",{"node":"attributes"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,48]
Element[4,43] !setValue
Element[15,43]
```

## prints {"mode":"copy"}: code

```
<ul><li id="a"><noscript><p>text</noscript></ul>
```
