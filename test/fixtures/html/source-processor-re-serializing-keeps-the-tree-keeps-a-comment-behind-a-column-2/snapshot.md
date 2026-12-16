## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] comment[12,20|16,17|12,16]<!-- close[20,28|22,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="table" name[1,6] content[7,20] startTag[0,7] endTag[20,28]
        childNodes: Element[7,20] name="colgroup" name[8,11] content[12,20]
          childNodes[0]: Element[7,12] name="col" selfClosing name[8,11] content[12,12] startTag[7,12]
          childNodes[1]: Comment[12,20] value="c"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><col /><!--c--></table>
```

## prints {"mode":"minify"}: code

```
<table><col></table>
```

## prints {"mode":"copy"}: code

```
<table><col><!--c--></table>
```
