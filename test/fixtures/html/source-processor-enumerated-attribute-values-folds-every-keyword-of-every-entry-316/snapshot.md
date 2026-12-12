## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] attr[15,20|22,32|21,22|32,33]" open[11,34|12,14] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,34] startTag[0,7]
        childNodes: Element[7,34] name="tbody" name[8,10] content[11,34]
          childNodes: Element[7,34] name="tr" name[8,10] content[11,34] startTag[7,11]
            childNodes: Element[11,34] name="th" name[12,14] content[34,34] startTag[11,34]
              attributes: Attribute[15,33] name="scope" value="ZzCustomZz" name[15,20] value[22,32]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[34,34]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tr><th scope="ZzCustomZz"></th></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><th scope=ZzCustomZz></table>
```

## prints {"mode":"copy"}: code

```
<table><tr><th scope="ZzCustomZz">
```
