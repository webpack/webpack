## tokenizes: tokens

```
open[0,8|1,7] text[8,9] close[9,18|11,17] text[18,23] open[23,31|24,30] text[31,32] close[32,41|34,40] text[41,47] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="strong" name[1,7] content[8,9] startTag[0,8] endTag[9,18]
        childNodes: Text[8,9] value="a"
      childNodes[1]: Text[18,23] value="->"
      childNodes[2]: Element[23,41] name="strong" name[24,30] content[31,32] startTag[23,31] endTag[32,41]
        childNodes: Text[31,32] value="b"
      childNodes[3]: Text[41,47] value="->\n"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<strong>a</strong>-&gt;<strong>b</strong>-&gt;

```

## prints {"mode":"minify"}: code

```
<strong>a</strong>-><strong>b</strong>->

```
