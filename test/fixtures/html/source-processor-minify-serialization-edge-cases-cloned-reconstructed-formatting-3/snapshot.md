## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,7] close[7,11|9,10] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[3,16] name="p" name[4,5] content[6,12] startTag[3,6] endTag[12,16]
        childNodes[0]: Element[0,11] name="b"
          childNodes: Text[6,7] value="x"
        childNodes[1]: Text[11,12] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,11]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<b></b><p><b>x</b>y</p>
```

## prints {"mode":"minify"}: code

```
<b></b><p><b>x</b>y
```

## prints {"mode":"copy"}: code

```
<b><p>x</b>y</p>
```
