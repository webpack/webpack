## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,9|6,8] text[9,10] open[10,14|11,13] text[14,15] open[15,19|16,18] text[19,20] close[20,25|22,24] text[25,26] close[26,31|28,30] text[31,32] close[32,37|34,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="ul" name[1,3] content[4,37] startTag[0,4]
        childNodes[0]: Text[4,5] value="\n"
        childNodes[1]: Element[5,37] name="li" name[6,8] content[9,32] startTag[5,9] endTag[32,37]
          childNodes[0]: Text[9,10] value="a"
          childNodes[1]: Element[10,31] name="ul" name[11,13] content[14,26] startTag[10,14] endTag[26,31]
            childNodes[0]: Text[14,15] value="\n"
            childNodes[1]: Element[15,25] name="li" name[16,18] content[19,20] startTag[15,19] endTag[20,25]
              childNodes: Text[19,20] value="b"
            childNodes[2]: Text[25,26] value="\n"
          childNodes[2]: Text[31,32] value="\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<ul>
<li>a<ul>
<li>b</li>
</ul>
</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul>
<li>a<ul>
<li>b</li>
</ul>
</ul>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<ul><li>a<ul><li>b</ul></ul>
```

## prints {"mode":"copy"}: code

```
<ul>
<li>a<ul>
<li>b</li>
</ul>
</li>
```
