## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="table" name[1,6] content[7,17] startTag[0,7]
        childNodes: Element[7,17] name="colgroup" name[8,16] content[17,17] startTag[7,17]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[17,17]:expected-closing-tag-but-got-eof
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
<table><colgroup>
```
