## tokenizes: tokens

```
open[0,5|1,4] open[5,9|6,8] text[9,10] close[10,15|12,14] open[15,19|16,18] text[19,20] close[20,25|22,24] close[25,31|27,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[5,25] startTag[0,5] endTag[25,31]
        childNodes[0]: Element[5,15] name="rt" name[6,8] content[9,10] startTag[5,9] endTag[10,15]
          childNodes: Text[9,10] value="a"
        childNodes[1]: Element[15,25] name="rt" name[16,18] content[19,20] startTag[15,19] endTag[20,25]
          childNodes: Text[19,20] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,9]:unexpected-start-tag warning[15,19]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><rt>a</rt><rt>b</rt></div>
```

## prints {"mode":"minify"}: code

```
<div><rt>a</rt><rt>b</div>
```
