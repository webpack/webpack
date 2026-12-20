## tokenizes: tokens

```
open[0,3|1,2] text[3,4] attr[7,11|13,23|12,13|23,24]" attr[25,30|31,32] attr[33,39|-1,-1] open[4,40|5,6] text[40,41] close[41,45|43,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="p" name[1,2] content[3,45] startTag[0,3]
        childNodes[0]: Text[3,4] value="\n"
        childNodes[1]: Element[4,45] name="a" name[5,6] content[40,41] startTag[4,40] endTag[41,45]
          attributes[0]: Attribute[7,24] name="href" value="/x?a&b" name[7,11] value[13,23]
          attributes[1]: Attribute[25,32] name="title" value="t" name[25,30] value[31,32]
          attributes[2]: Attribute[33,39] name="data-x" name[33,39]
          childNodes: Text[40,41] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>
<a href="/x?a&amp;b" title="t" data-x>y</a></p>
```

## prints {"mode":"minify"}: code

```
<p>
<a href=/x?a&b title=t data-x>y</a>
```

## prints {"mode":"copy"}: code

```
<p>
<a href="/x?a&amp;b" title=t data-x>y</a>
```
