## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] close[11,18|13,17] close[18,24|20,23] open[24,27|25,26] open[27,31|28,30] close[31,36|33,35] close[36,40|38,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="div" name[1,4] content[5,18] startTag[0,5] endTag[18,24]
        childNodes: Element[5,18] name="span" name[6,10] content[11,11] startTag[5,11] endTag[11,18]
      childNodes[1]: Element[24,40] name="p" name[25,26] content[27,36] startTag[24,27] endTag[36,40]
        childNodes: Element[27,36] name="em" name[28,30] content[31,31] startTag[27,31] endTag[31,36]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><span></span></div><p><em></em></p>
```

## prints {"mode":"minify"}: code

```
<div><span></span></div><p><em></em>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<p>
```
