## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] comment[12,20|16,17|12,16]<!-- end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="table" name[1,6] content[7,20] startTag[0,7]
        childNodes: Element[7,20] name="colgroup" name[8,11] content[12,20]
          childNodes[0]: Element[7,12] name="col" selfClosing name[8,11] content[12,12] startTag[7,12]
          childNodes[1]: Comment[12,20] value="c"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[20,20]:expected-closing-tag-but-got-eof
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
<table><col><!--c-->
```
