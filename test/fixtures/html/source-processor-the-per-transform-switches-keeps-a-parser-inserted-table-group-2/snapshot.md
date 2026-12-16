## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,22|18,21] close[22,33|24,32] close[33,41|35,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="table" name[1,6] content[7,33] startTag[0,7] endTag[33,41]
        childNodes: Element[7,22] name="colgroup" name[8,16] content[17,22] startTag[7,17]
          childNodes: Element[17,22] name="col" selfClosing name[18,21] content[22,22] startTag[17,22]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup><col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><col></table>
```

## prints {"mode":"minify","transforms":{"removeOptionalTags":false}}: code

```
<table><colgroup><col></colgroup></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><col></colgroup></table>
```
