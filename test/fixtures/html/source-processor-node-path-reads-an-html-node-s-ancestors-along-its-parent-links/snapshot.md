## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] open[8,11|9,10] text[11,12] close[12,16|14,15] close[16,20|18,19] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="div" name[1,4] content[5,20] startTag[0,5] endTag[20,26]
        childNodes: Element[5,20] name="p" name[6,7] content[8,16] startTag[5,8] endTag[16,20]
          childNodes: Element[8,16] name="b" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
            childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p><b>x</b></p></div>
```

## prints {"mode":"minify"}: code

```
<div><p><b>x</b></div>
```
