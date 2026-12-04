## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,13] text[14,17] close[17,26|19,25] close[26,33|28,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="span" name[1,5] content[6,26] startTag[0,6] endTag[26,33]
        childNodes: Element[6,26] name="iframe" name[7,13] content[14,17] startTag[6,14] endTag[17,26]
          childNodes: Text[14,17] value="<&>"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<span><iframe><&></iframe></span>
```

## prints {"mode":"beautify"}: code

```
<span><iframe><&></iframe></span>
```
