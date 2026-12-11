## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] text[13,22] close[22,31|24,30] close[31,37|33,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="svg" svg name[1,4] content[5,31] startTag[0,5] endTag[31,37]
        childNodes: Element[5,31] name="script" svg name[6,12] content[13,22] startTag[5,13] endTag[22,31]
          childNodes: Text[13,22] value="<b>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><script>&lt;b&gt;</script></svg>
```

## prints {"mode":"minify"}: code

```
<svg><script>&lt;b></script></svg>
```
