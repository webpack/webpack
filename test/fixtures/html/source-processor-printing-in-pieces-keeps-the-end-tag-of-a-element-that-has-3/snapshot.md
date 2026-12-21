## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,10|10,11]/ open[12,21|13,19|19,20]/ close[21,27|23,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="svg" svg name[1,4] content[5,21] startTag[0,5] endTag[21,27]
        childNodes[0]: Element[5,12] name="path" svg selfClosing name[6,10] content[12,12] startTag[5,12]
        childNodes[1]: Element[12,21] name="circle" svg selfClosing name[13,19] content[21,21] startTag[12,21]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><path /><circle /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><path/><circle/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><path/><circle/></svg>
```
