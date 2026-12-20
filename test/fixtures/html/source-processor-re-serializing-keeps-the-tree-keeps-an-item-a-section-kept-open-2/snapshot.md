## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] open[8,17|9,16] open[17,21|18,20] text[21,22] close[22,27|24,26] close[27,37|29,36] close[37,42|39,41] close[42,47|44,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="ul" name[1,3] content[4,42] startTag[0,4] endTag[42,47]
        childNodes: Element[4,42] name="li" name[5,7] content[8,37] startTag[4,8] endTag[37,42]
          childNodes: Element[8,37] name="section" name[9,16] content[17,27] startTag[8,17] endTag[27,37]
            childNodes: Element[17,27] name="li" name[18,20] content[21,22] startTag[17,21] endTag[22,27]
              childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li><section><li>x</li></section></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li><section><li>x</section></ul>
```
