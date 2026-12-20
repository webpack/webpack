## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] text[18,32] close[32,36|34,35] attr[39,44|46,60|45,46|60,61]" attr[62,65|67,83|66,67|83,84]" open[36,85|37,38] text[85,86] close[86,90|88,89] end=90
```

## parses: tree

```
Document[0,90]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,36] name="p" name[16,17] content[18,32] startTag[15,18] endTag[32,36]
        childNodes: Text[18,32] value="<%= a %>"
      childNodes[1]: Element[36,90] name="a" name[37,38] content[85,86] startTag[36,85] endTag[86,90]
        attributes[0]: Attribute[39,61] name="title" value="<%= b %>" name[39,44] value[46,60]
        attributes[1]: Attribute[62,84] name="rel" value="<?php c ?>" name[62,65] value[67,83]
        childNodes: Text[85,86] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p>&lt;%= a %&gt;</p><a
  title="&lt;%= b %&gt;"
  rel="&lt;?php c ?&gt;"
  >x</a
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p>&lt;%= a %></p><a title="&lt;%= b %>" rel="&lt;?php c ?>">x</a>
```

## prints {"mode":"copy"}: code

```
<!doctype html><p>&lt;%= a %&gt;</p><a title="&lt;%= b %&gt;" rel="&lt;?php c ?&gt;">x</a>
```
