## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] open[10,17|11,16] open[17,20|18,19] close[20,24|22,23] open[24,28|25,27] open[28,33|29,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,10] name="i" name[8,9] content[10,10] startTag[7,10]
      childNodes[1]: Element[0,24] name="i"
        childNodes: Element[17,24] name="a" name[18,19] content[20,24] startTag[17,20]
      childNodes[2]: Element[24,33] name="li" name[25,27] content[28,33] startTag[24,28]
        childNodes: Element[28,33] name="rtc" name[29,32] content[33,33] startTag[28,33]
      childNodes[3]: Element[0,33] name="table" name[1,6] content[7,33] startTag[0,7]
        childNodes: Element[10,33] name="tfoot" name[11,16] content[17,33] startTag[10,17]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[17,20]:unexpected-start-tag-implies-table-voodoo warning[20,24]:unexpected-end-tag-implies-table-voodoo warning[20,24]:adoption-agency-1.3 warning[24,28]:unexpected-start-tag-implies-table-voodoo warning[28,33]:unexpected-start-tag-implies-table-voodoo warning[28,33]:unexpected-start-tag warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><i><tfoot><a></i><li><rtc>
```

## prints {"mode":"beautify"}: code

```
<table><i><tfoot><a></i><li><rtc>
```
