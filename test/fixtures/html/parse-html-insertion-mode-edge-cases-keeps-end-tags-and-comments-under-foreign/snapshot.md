## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] close[13,22|15,21] comment[22,30|26,27|22,26]<!-- close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="svg" svg name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes[0]: Element[5,22] name="circle" svg name[6,12] content[13,13] startTag[5,13] endTag[13,22]
        childNodes[1]: Comment[22,30] value="c"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><circle></circle><!--c--></svg>
```

## prints {"mode":"minify"}: code

```
<svg><circle></circle></svg>
```
