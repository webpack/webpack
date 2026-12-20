## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] open[13,17|14,16] text[17,18] close[18,23|20,22] text[23,27] close[27,32|29,31] open[32,36|33,35] text[36,37] close[37,42|39,41] close[42,47|44,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="ul" name[1,3] content[4,42] startTag[0,4] endTag[42,47]
        childNodes[0]: Element[4,32] name="li" name[5,7] content[8,32] startTag[4,8]
          childNodes[0]: Text[8,9] value="a"
          childNodes[1]: Element[9,32] name="ul" name[10,12] content[13,27] startTag[9,13] endTag[27,32]
            childNodes[0]: Element[13,23] name="li" name[14,16] content[17,18] startTag[13,17] endTag[18,23]
              childNodes: Text[17,18] value="b"
            childNodes[1]: Text[23,27] value="tail"
        childNodes[1]: Element[32,42] name="li" name[33,35] content[36,37] startTag[32,36] endTag[37,42]
          childNodes: Text[36,37] value="c"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a<ul><li>b</li>tail</ul></li><li>c</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<ul><li>b</li>tail</ul><li>c</ul>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<ul><li>a<ul><li>b</li>tail</ul><li>c</ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>a<ul><li>b</li>tail</ul><li>c</li></ul>
```
