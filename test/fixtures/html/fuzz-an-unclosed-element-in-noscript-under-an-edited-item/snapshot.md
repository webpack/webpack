## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] open[8,18|9,17] open[18,21|19,20] text[21,25] close[25,36|27,35] close[36,41|38,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="ul" name[1,3] content[4,36] startTag[0,4] endTag[36,41]
        childNodes: Element[4,36] name="li" name[5,7] content[8,36] startTag[4,8]
          childNodes: Element[8,36] name="noscript" name[9,17] content[18,25] startTag[8,18] endTag[25,36]
            childNodes: Element[18,36] name="p" name[19,20] content[21,36] startTag[18,21]
              childNodes: Text[21,25] value="text"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[25,36]:unexpected-end-tag warning[36,41]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<ul><li><noscript><p>text</noscript></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li><noscript><p>text</noscript></ul>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"li","do":"setName","args":["dd"]}]}}: code

```
<ul><dd><noscript><p>text</noscript></dd></ul>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"li","do":"setName","args":["dd"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,41]
Element[4,36] !setName
Element[8,36]
```

## prints {"mode":"copy"}: code

```
<ul><li><noscript><p>text</noscript></ul>
```
