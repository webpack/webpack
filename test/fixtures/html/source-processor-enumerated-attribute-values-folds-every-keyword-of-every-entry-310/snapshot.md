## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] attr[15,20|22,25|21,22|25,26]" open[11,27|12,14] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="table" name[1,6] content[7,27] startTag[0,7]
        childNodes: Element[7,27] name="tbody" name[8,10] content[11,27]
          childNodes: Element[7,27] name="tr" name[8,10] content[11,27] startTag[7,11]
            childNodes: Element[11,27] name="th" name[12,14] content[27,27] startTag[11,27]
              attributes: Attribute[15,26] name="scope" value="COL" name[15,20] value[22,25]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tr><th scope="COL"></th></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><th scope=col></table>
```

## prints {"mode":"copy"}: code

```
<table><tr><th scope="COL">
```
