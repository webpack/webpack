## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] open[13,17|14,16] text[17,18] close[18,23|20,22] close[23,28|25,27] open[28,32|29,31] text[32,33] close[33,38|35,37] close[38,43|40,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="ul" name[1,3] content[4,38] startTag[0,4] endTag[38,43]
        childNodes[0]: Element[4,28] name="li" name[5,7] content[8,28] startTag[4,8]
          childNodes[0]: Text[8,9] value="a"
          childNodes[1]: Element[9,28] name="ul" name[10,12] content[13,23] startTag[9,13] endTag[23,28]
            childNodes: Element[13,23] name="li" name[14,16] content[17,18] startTag[13,17] endTag[18,23]
              childNodes: Text[17,18] value="b"
        childNodes[1]: Element[28,38] name="li" name[29,31] content[32,33] startTag[28,32] endTag[33,38]
          childNodes: Text[32,33] value="c"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<ul><li>b</ul><li>c</ul>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<ul><li>a<ul><li>b</ul><li>c</ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>a<ul><li>b</li></ul><li>c</li></ul>
```
