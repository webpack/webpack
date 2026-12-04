## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,6] open[7,12|8,11] open[12,17|13,16] open[17,22|18,21] open[22,29|23,28] close[29,33|31,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Element[3,7] name="em" name[4,6] content[7,7] startTag[3,7]
          childNodes: Element[7,12] name="foo" name[8,11] content[12,12] startTag[7,12]
            childNodes: Element[12,17] name="foo" name[13,16] content[17,17] startTag[12,17]
              childNodes: Element[17,22] name="foo" name[18,21] content[22,22] startTag[17,22]
      childNodes[1]: Element[22,33] name="aside" name[23,28] content[29,33] startTag[22,29]
        childNodes: Element[0,33] name="b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[29,33]:adoption-agency-1.3 warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b><em><foo><foo><foo></foo></foo></foo></em></b><aside><b></b></aside>
```

## prints {"mode":"beautify"}: code

```
<b><em><foo><foo><foo></foo></foo></foo></em></b><aside><b></b></aside>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Element[3,7] name="em" name[4,6] content[7,7] startTag[3,7]
          childNodes: Element[7,12] name="foo" name[8,11] content[12,12] startTag[7,12]
            childNodes: Element[12,17] name="foo" name[13,16] content[17,17] startTag[12,17]
              childNodes: Element[17,22] name="foo" name[18,21] content[22,22] startTag[17,22]
      childNodes[1]: Element[22,33] name="aside" name[23,28] content[29,33] startTag[22,29]
        childNodes: Element[0,33] name="b"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[29,33]:adoption-agency-1.3 warning[33,33]:expected-closing-tag-but-got-eof
```
