## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] text[10,11] close[11,16|13,15] open[16,19|17,18] text[19,20] close[20,24|22,23] close[24,31|26,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="math" mathml name[1,5] content[6,16] startTag[0,6]
        childNodes: Element[6,16] name="mi" mathml name[7,9] content[10,11] startTag[6,10] endTag[11,16]
          childNodes: Text[10,11] value="a"
      childNodes[1]: Element[16,24] name="p" name[17,18] content[19,20] startTag[16,19] endTag[20,24]
        childNodes: Text[19,20] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,19]:unexpected-html-element-in-foreign-content warning[24,31]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<math><mi>a</mi></math><p>b</p>
```

## prints {"mode":"minify"}: code

```
<math><mi>a</mi></math><p>b
```

## prints {"mode":"copy"}: code

```
<math><mi>a</mi><p>b</p></math>
```
