## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,23|25,54|24,25|54,55]" open[15,56|16,17] text[56,57] close[57,61|59,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,61] name="a" name[16,17] content[56,57] startTag[15,56] endTag[57,61]
        attributes: Attribute[18,55] name="title" value="<!--#echo --> <b>" name[18,23] value[25,54]
        childNodes: Text[56,57] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><a title="&lt;!--#echo --&gt; &lt;b&gt;">x</a>
```

## prints {"mode":"minify"}: code

```
<!doctype html><a title="&lt;!--#echo --> <b>">x</a>
```
