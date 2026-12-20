## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,13|5,12] open[13,16|14,15] text[16,17] open[17,20|18,19] text[20,21] close[21,31|23,30] text[31,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="a" name[1,2] content[3,32] startTag[0,3]
        childNodes[0]: Text[3,4] value="1"
        childNodes[1]: Element[4,31] name="marquee" name[5,12] content[13,21] startTag[4,13] endTag[21,31]
          childNodes[0]: Element[13,20] name="a" name[14,15] content[16,20] startTag[13,16]
            childNodes: Text[16,17] value="2"
          childNodes[1]: Element[17,21] name="a" name[18,19] content[20,21] startTag[17,20]
            childNodes: Text[20,21] value="3"
        childNodes[2]: Text[31,32] value="4"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[17,20]:unexpected-start-tag-implies-end-tag warning[21,31]:end-tag-too-early warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a>1<marquee><a>2</a><a>3</a></marquee>4</a>
```

## prints {"mode":"copy"}: code

```
<a>1<marquee><a>2<a>3</marquee>4
```
