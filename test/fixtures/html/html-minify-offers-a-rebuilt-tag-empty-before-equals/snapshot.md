## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,34|32,33] attr[37,42|43,52] warning[53,54]:unexpected-equals-sign-before-attribute-name attr[53,55|-1,-1] open[34,56|35,36] text[56,59] open[59,62|60,61] text[62,65] close[65,69|67,68] text[69,70] end=70
```

## parses: tree

```
Document[0,70]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,59] name="p" name[32,33] content[34,59] startTag[31,34]
        childNodes: Element[34,59] name="b" name[35,36] content[56,59] startTag[34,56]
          attributes[0]: Attribute[37,52] name="style" value="color:red" name[37,42] value[43,52]
          attributes[1]: Attribute[53,55] name="=x" name[53,55]
          childNodes: Text[56,59] value="one"
      childNodes[1]: Element[59,70] name="p" name[60,61] content[62,70] startTag[59,62]
        childNodes[0]: Element[0,69] name="b"
          attributes[0]: Attribute[-1,-1] name="style" value="color:red"
          attributes[1]: Attribute[-1,-1] name="=x"
          childNodes: Text[62,65] value="two"
        childNodes[1]: Text[69,70] value="\n"
```

## parses: errors

```
warning[53,54]:unexpected-equals-sign-before-attribute-name warning[59,62]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title
  >t</title
><p><b style=color:red =x>one</b></p><p><b style="color:red" =x>two</b>
</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><p><b style=color:red =x>one</b><p><b style=color:red =x>two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":"empty"}: code

```
<!doctype html><title>t</title><p><b style="" =x>one</b><p><b style="" =x>two</b>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><p><b style=color:red =x>one<p>two</b>

```
