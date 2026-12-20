## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] attr[15,20|22,30|21,22|30,31]" open[11,32|12,14] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="table" name[1,6] content[7,32] startTag[0,7]
        childNodes: Element[7,32] name="tbody" name[8,10] content[11,32]
          childNodes: Element[7,32] name="tr" name[8,10] content[11,32] startTag[7,11]
            childNodes: Element[11,32] name="td" name[12,14] content[32,32] startTag[11,32]
              attributes: Attribute[15,31] name="scope" value="ROWGROUP" name[15,20] value[22,30]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tr><td scope="ROWGROUP"></td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td scope=rowgroup></table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td scope="ROWGROUP">
```
