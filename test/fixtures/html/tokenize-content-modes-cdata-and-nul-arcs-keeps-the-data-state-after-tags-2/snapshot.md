## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] close[13,17|15,16] close[17,28|19,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="fieldset" name[1,9] content[10,17] startTag[0,10] endTag[17,28]
        childNodes: Element[10,17] name="b" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<fieldset><b></b></fieldset>
```

## parses {"entry":"tokenize","options":{"scripting":true}}: tokens

```
open[0,10|1,9] open[10,13|11,12] close[13,17|15,16] close[17,28|19,27] end=28
```
