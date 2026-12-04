## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] text[10,11] close[11,17|13,16] close[17,23|19,22] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="div" name[1,4] content[5,17] startTag[0,5] endTag[17,23]
        childNodes: Element[5,17] name="svg" svg name[6,9] content[10,11] startTag[5,10] endTag[11,17]
          childNodes: Text[10,11] value=" "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><svg> </svg></div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<div><svg> </svg></div>
```
