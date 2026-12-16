## tokenizes: tokens

```
open[0,3|1,2] attr[10,15|16,21] open[3,22|4,9] text[22,34] close[34,42|36,41] attr[49,54|55,60] open[42,61|43,48] text[61,73] close[73,81|75,80] attr[88,93|94,100] open[81,101|82,87] text[101,113] close[113,121|115,120] attr[128,133|134,135] open[121,136|122,127] text[136,148] close[148,156|150,155] end=156
```

## parses: tree

```
Document[0,156]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,156] name="p" name[1,2] content[3,156] startTag[0,3]
        childNodes[0]: Element[3,42] name="style" name[4,9] content[22,34] startTag[3,22] endTag[34,42]
          attributes: Attribute[10,21] name="media" value="print" name[10,15] value[16,21]
          childNodes: Text[22,34] value="a{color:red}"
        childNodes[1]: Element[42,81] name="style" name[43,48] content[61,73] startTag[42,61] endTag[73,81]
          attributes: Attribute[49,60] name="media" value="print" name[49,54] value[55,60]
          childNodes: Text[61,73] value="b{color:red}"
        childNodes[2]: Element[81,121] name="style" name[82,87] content[101,113] startTag[81,101] endTag[113,121]
          attributes: Attribute[88,100] name="media" value="screen" name[88,93] value[94,100]
          childNodes: Text[101,113] value="c{color:red}"
        childNodes[3]: Element[121,156] name="style" name[122,127] content[136,148] startTag[121,136] endTag[148,156]
          attributes: Attribute[128,135] name="title" value="x" name[128,133] value[134,135]
          childNodes: Text[136,148] value="d{color:red}"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  ><style media="print">a{color:red}</style
  ><style media="print">b{color:red}</style
  ><style media="screen">c{color:red}</style
  ><style title="x">d{color:red}</style></p
>
```

## prints {"mode":"minify"}: code

```
<p><style media=print>a{color:red}</style><style media=print>b{color:red}</style><style media=screen>c{color:red}</style><style title=x>d{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<p><style media=print>a,b{color:red}</style><style media=screen>c{color:red}</style><style title=x>d{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<p><style media=print>a{color:red}</style><style media=print>b{color:red}</style><style media=screen>c{color:red}</style><style title=x>d{color:red}</style>
```
