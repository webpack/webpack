## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] comment[14,22|18,19|14,18]<!-- open[22,26|23,25] text[26,27] close[27,32|29,31] close[32,37|34,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="ul" name[1,3] content[4,32] startTag[0,4] endTag[32,37]
        childNodes[0]: Element[4,14] name="li" name[5,7] content[8,9] startTag[4,8] endTag[9,14]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Comment[14,22] value="c"
        childNodes[2]: Element[22,32] name="li" name[23,25] content[26,27] startTag[22,26] endTag[27,32]
          childNodes: Text[26,27] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a</li><!--c--><li>b</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<li>b</ul>
```
