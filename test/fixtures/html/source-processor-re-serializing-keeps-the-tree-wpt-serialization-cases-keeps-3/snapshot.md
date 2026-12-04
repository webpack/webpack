## tokenizes: tokens

```
open[0,6|1,5] open[6,15|7,14] text[15,18] close[18,28|20,27] close[28,35|30,34] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="span" name[1,5] content[6,28] startTag[0,6] endTag[28,35]
        childNodes: Element[6,28] name="noembed" name[7,14] content[15,18] startTag[6,15] endTag[18,28]
          childNodes: Text[15,18] value="<&>"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<span><noembed><&></noembed></span>
```

## prints {"mode":"beautify"}: code

```
<span><noembed><&></noembed></span>
```
