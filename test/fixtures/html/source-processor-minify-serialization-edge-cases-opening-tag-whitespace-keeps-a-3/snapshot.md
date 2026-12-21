## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,12|12,13]/ close[14,20|16,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="svg" svg name[1,4] content[5,14] startTag[0,5] endTag[14,20]
        childNodes: Element[5,14] name="circle" svg selfClosing name[6,12] content[14,14] startTag[5,14]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><circle /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><circle/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><circle/></svg>
```
