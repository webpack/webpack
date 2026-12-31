## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,34|32,33] attr[37,42|44,54|43,44|54,55]" attr[56,63|65,71|64,65|71,72]" attr[73,78|79,80] open[34,81|35,36] text[81,84] open[84,87|85,86] text[87,90] close[90,94|92,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,84] name="p" name[32,33] content[34,84] startTag[31,34]
        childNodes: Element[34,84] name="b" name[35,36] content[81,84] startTag[34,81]
          attributes[0]: Attribute[37,55] name="style" value="color: red" name[37,42] value[44,54]
          attributes[1]: Attribute[56,72] name="onclick" value="a( 1 )" name[56,63] value[65,71]
          attributes[2]: Attribute[73,80] name="title" value="t" name[73,78] value[79,80]
          childNodes: Text[81,84] value="one"
      childNodes[1]: Element[84,95] name="p" name[85,86] content[87,95] startTag[84,87]
        childNodes[0]: Element[0,94] name="b"
          attributes[0]: Attribute[-1,-1] name="style" value="color: red"
          attributes[1]: Attribute[-1,-1] name="onclick" value="a( 1 )"
          attributes[2]: Attribute[-1,-1] name="title" value="t"
          childNodes: Text[87,90] value="two"
        childNodes[1]: Text[94,95] value="\n"
```

## parses: errors

```
warning[84,87]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><p
  ><b style="color: red" onclick="a( 1 )" title="t">one</b></p
><p><b style="color: red" onclick="a( 1 )" title="t">two</b>
</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><p><b style="color: red" onclick="a( 1 )" title=t>one</b><p><b style="color: red" onclick="a( 1 )" title=t>two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><title>t</title><p><b style=color:red onclick="a( 1 )" title=t>one</b><p><b style=color:red onclick="a( 1 )" title=t>two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red","javascript/event-handler":"a()","css":"a{}"}}}: code

```
<!doctype html><title>t</title><p><b style=color:red onclick=a() title=t>one</b><p><b style=color:red onclick=a() title=t>two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<!doctype html><title>t</title><p><b style="color: red" onclick="a( 1 )" title=t>one</b><p><b style="color: red" onclick="a( 1 )" title=t>two</b>

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red" javascript/event-handler:"a( 1 )" css/block-contents:"color: red" javascript/event-handler:"a( 1 )"
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","normalizeAttributeQuotes":false}: code

```
<!doctype html><title>t</title><p><b style=color:red onclick="a( 1 )" title=t>one</b><p><b style=color:red onclick="a( 1 )" title=t>two</b>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><p><b style="color: red" onclick="a( 1 )" title=t>one<p>two</b>

```
