## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,23|18,22] close[23,34|25,33] close[34,42|36,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="table" name[1,6] content[7,34] startTag[0,7] endTag[34,42]
        childNodes: Element[7,23] name="colgroup" name[8,16] content[17,23] startTag[7,17]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[17,23]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<table><colgroup></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><colgroup></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><html></colgroup></table>
```
