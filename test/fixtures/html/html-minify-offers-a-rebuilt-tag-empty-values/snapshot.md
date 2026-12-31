## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,34|32,33] attr[37,42|44,45|43,44|45,46]" attr[47,54|56,58|55,56|58,59]" open[34,60|35,36] text[60,63] open[63,66|64,65] text[66,69] close[69,73|71,72] text[73,74] end=74
```

## parses: tree

```
Document[0,74]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,63] name="p" name[32,33] content[34,63] startTag[31,34]
        childNodes: Element[34,63] name="b" name[35,36] content[60,63] startTag[34,60]
          attributes[0]: Attribute[37,46] name="style" value=";" name[37,42] value[44,45]
          attributes[1]: Attribute[47,59] name="onclick" value="  " name[47,54] value[56,58]
          childNodes: Text[60,63] value="one"
      childNodes[1]: Element[63,74] name="p" name[64,65] content[66,74] startTag[63,66]
        childNodes[0]: Element[0,73] name="b"
          attributes[0]: Attribute[-1,-1] name="style" value=";"
          attributes[1]: Attribute[-1,-1] name="onclick" value="  "
          childNodes: Text[66,69] value="two"
        childNodes[1]: Text[73,74] value="\n"
```

## parses: errors

```
warning[63,66]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><p><b style=";" onclick="  ">one</b></p><p
  ><b style=";" onclick="  ">two</b>
</p
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><p><b style=; onclick="  ">one</b><p><b style=; onclick="  ">two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><title>t</title><p><b style onclick="  ">one</b><p><b style onclick="  ">two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","removeEmptyAttributes":true}: code

```
<!doctype html><title>t</title><p><b onclick="  ">one</b><p><b onclick="  ">two</b>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><p><b style=";" onclick="  ">one<p>two</b>

```
