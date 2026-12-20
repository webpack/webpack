## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] open[14,18|15,17] text[18,19] close[19,24|21,23] close[24,29|26,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="ul" name[1,3] content[4,24] startTag[0,4] endTag[24,29]
        childNodes[0]: Element[4,14] name="li" name[5,7] content[8,9] startTag[4,8] endTag[9,14]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[14,24] name="li" name[15,17] content[18,19] startTag[14,18] endTag[19,24]
          childNodes: Text[18,19] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a</li><li>b</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<li>b</ul>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<ul><li>a<li>b</ul>
```
