## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] text[10,11] close[11,16|13,15] open[16,20|17,19] text[20,21] close[21,26|23,25] close[26,33|28,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="ruby" name[1,5] content[6,26] startTag[0,6] endTag[26,33]
        childNodes[0]: Element[6,16] name="rt" name[7,9] content[10,11] startTag[6,10] endTag[11,16]
          childNodes: Text[10,11] value="a"
        childNodes[1]: Element[16,26] name="rt" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
          childNodes: Text[20,21] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ruby><rt>a</rt><rt>b</rt></ruby>
```

## prints {"mode":"minify"}: code

```
<ruby><rt>a<rt>b</ruby>
```
