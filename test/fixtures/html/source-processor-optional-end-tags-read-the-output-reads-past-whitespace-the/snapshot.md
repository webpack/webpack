## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,9|6,8] open[9,12|10,11] text[12,13] close[13,17|15,16] text[17,18] close[18,23|20,22] text[23,24] open[24,28|25,27] open[28,31|29,30] text[31,32] close[32,36|34,35] text[36,37] close[37,42|39,41] text[42,43] close[43,48|45,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="ul" name[1,3] content[4,43] startTag[0,4] endTag[43,48]
        childNodes[0]: Text[4,5] value="\n"
        childNodes[1]: Element[5,23] name="li" name[6,8] content[9,18] startTag[5,9] endTag[18,23]
          childNodes[0]: Element[9,17] name="p" name[10,11] content[12,13] startTag[9,12] endTag[13,17]
            childNodes: Text[12,13] value="a"
          childNodes[1]: Text[17,18] value="\n"
        childNodes[2]: Text[23,24] value="\n"
        childNodes[3]: Element[24,42] name="li" name[25,27] content[28,37] startTag[24,28] endTag[37,42]
          childNodes[0]: Element[28,36] name="p" name[29,30] content[31,32] startTag[28,31] endTag[32,36]
            childNodes: Text[31,32] value="b"
          childNodes[1]: Text[36,37] value="\n"
        childNodes[4]: Text[42,43] value="\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul>
<li><p>a</p>
</li>
<li><p>b</p>
</li>
</ul>
```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<ul><li><p>a<li><p>b</ul>
```

## prints {"mode":"minify","collapseWhitespace":"conservative"}: code

```
<ul> <li><p>a</p> </li> <li><p>b</p> </li> </ul>
```

## prints {"mode":"minify","collapseWhitespace":"smart"}: code

```
<ul><li><p>a<li><p>b</ul>
```
