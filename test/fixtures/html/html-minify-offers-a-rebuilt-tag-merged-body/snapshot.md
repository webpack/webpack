## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] attr[37,42|43,44] open[31,45|32,36] text[45,48] attr[54,59|61,71|60,61|71,72]" attr[73,80|82,88|81,82|88,89]" open[48,90|49,53] text[90,94] end=94
```

## parses: tree

```
Document[0,94]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[31,94] name="body" name[32,36] content[45,94] startTag[31,45]
      attributes[0]: Attribute[37,44] name="class" value="a" name[37,42] value[43,44]
      attributes[1]: Attribute[54,72] name="style" value="color: red" name[54,59] value[61,71]
      attributes[2]: Attribute[73,89] name="onclick" value="a( 1 )" name[73,80] value[82,88]
      childNodes: Text[45,94] value="onetwo\n"
```

## parses: errors

```
warning[48,90]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><body
  class="a"
  style="color: red"
  onclick="a( 1 )"
  >onetwo
</body
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><body class=a style="color: red" onclick="a( 1 )">onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><title>t</title><body class=a style=color:red onclick="a( 1 )">onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red","javascript/event-handler":"a()","css":"a{}"}}}: code

```
<!doctype html><title>t</title><body class=a style=color:red onclick=a()>onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<!doctype html><title>t</title><body class=a style="color: red" onclick="a( 1 )">onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red" javascript/event-handler:"a( 1 )"
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","normalizeAttributeQuotes":false}: code

```
<!doctype html><title>t</title><body class=a style=color:red onclick="a( 1 )">onetwo
</body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><body class=a>one<body style="color: red" onclick="a( 1 )">two

```
