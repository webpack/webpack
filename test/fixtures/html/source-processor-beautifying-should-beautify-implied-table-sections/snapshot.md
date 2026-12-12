## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] open[16,20|17,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="table" name[1,6] content[7,21] startTag[0,7]
        childNodes: Element[7,21] name="tbody" name[8,10] content[11,21]
          childNodes: Element[7,21] name="tr" name[8,10] content[11,21] startTag[7,11]
            childNodes[0]: Element[11,16] name="td" name[12,14] content[15,16] startTag[11,15]
              childNodes: Text[15,16] value="1"
            childNodes[1]: Element[16,21] name="td" name[17,19] content[20,21] startTag[16,20]
              childNodes: Text[20,21] value="2"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>1</td><td>2</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>1<td>2</table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td>1<td>2
```
