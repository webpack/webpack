## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,11|5,10] open[11,15|12,14] open[15,18|16,17] text[18,19] open[19,22|20,21] text[22,23] close[23,28|25,27] close[28,36|30,35] text[36,37] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="a" name[1,2] content[3,37] startTag[0,3]
        childNodes[0]: Text[3,4] value="1"
        childNodes[1]: Element[4,36] name="table" name[5,10] content[11,28] startTag[4,11] endTag[28,36]
          childNodes: Element[11,28] name="tbody" name[12,14] content[15,28]
            childNodes: Element[11,28] name="tr" name[12,14] content[15,28]
              childNodes: Element[11,28] name="td" name[12,14] content[15,23] startTag[11,15] endTag[23,28]
                childNodes[0]: Element[15,22] name="a" name[16,17] content[18,22] startTag[15,18]
                  childNodes: Text[18,19] value="2"
                childNodes[1]: Element[19,23] name="a" name[20,21] content[22,23] startTag[19,22]
                  childNodes: Text[22,23] value="3"
        childNodes[2]: Text[36,37] value="4"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[11,15]:unexpected-cell-in-table-body warning[19,22]:unexpected-start-tag-implies-end-tag warning[23,28]:unexpected-cell-end-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a>1<table><td><a>2</a><a>3</a></td></table>4</a>
```

## prints {"mode":"minify"}: code

```
<a>1<table><td><a>2</a><a>3</a></table>4</a>
```

## prints {"mode":"copy"}: code

```
<a>1<table><td><a>2<a>3</td></table>4
```
