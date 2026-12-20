## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] close[12,20|14,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="table" name[1,6] content[7,12] startTag[0,7] endTag[12,20]
        childNodes: Element[7,12] name="colgroup" name[8,11] content[12,12]
          childNodes: Element[7,12] name="col" selfClosing name[8,11] content[12,12] startTag[7,12]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><col /></table>
```

## prints {"mode":"minify","transforms":{"removeOptionalTags":false}}: code

```
<table><colgroup><col></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><col></table>
```

## prints {"mode":"copy"}: code

```
<table><col></table>
```
