## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] open[13,17|14,16] text[17,18] close[18,23|20,22] open[23,31|24,30] close[31,40|33,39] close[40,45|42,44] open[45,49|46,48] text[49,50] close[50,55|52,54] close[55,60|57,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,60] name="ul" name[1,3] content[4,55] startTag[0,4] endTag[55,60]
        childNodes[0]: Element[4,45] name="li" name[5,7] content[8,45] startTag[4,8]
          childNodes[0]: Text[8,9] value="a"
          childNodes[1]: Element[9,45] name="ul" name[10,12] content[13,40] startTag[9,13] endTag[40,45]
            childNodes[0]: Element[13,23] name="li" name[14,16] content[17,18] startTag[13,17] endTag[18,23]
              childNodes: Text[17,18] value="b"
            childNodes[1]: Element[23,40] name="script" name[24,30] content[31,31] startTag[23,31] endTag[31,40]
        childNodes[1]: Element[45,55] name="li" name[46,48] content[49,50] startTag[45,49] endTag[50,55]
          childNodes: Text[49,50] value="c"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a<ul><li>b</li><script></script></ul></li><li>c</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<ul><li>b</li><script></script></ul><li>c</ul>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<ul><li>a<ul><li>b</li><script></script></ul><li>c</ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>a<ul><li>b</li><script></script></ul><li>c</li></ul>
```
