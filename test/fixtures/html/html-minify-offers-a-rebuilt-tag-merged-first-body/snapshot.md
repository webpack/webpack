## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] attr[37,42|43,52] attr[53,60|61,64] attr[65,67|68,69] open[31,70|32,36] text[70,73] attr[79,84|86,86|85,86|86,87]" open[73,88|74,78] text[88,92] end=92
```

## parses: tree

```
Document[0,92]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[31,92] name="body" name[32,36] content[70,92] startTag[31,70]
      attributes[0]: Attribute[37,52] name="style" value="color:red" name[37,42] value[43,52]
      attributes[1]: Attribute[53,64] name="onclick" value="a()" name[53,60] value[61,64]
      attributes[2]: Attribute[65,69] name="id" value="x" name[65,67] value[68,69]
      attributes[3]: Attribute[79,87] name="class" name[79,84] value[86,86]
      childNodes: Text[70,92] value="onetwo\n"
```

## parses: errors

```
warning[73,88]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><body
  style="color:red"
  onclick="a()"
  id="x"
  class
  >onetwo
</body
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><body style=color:red onclick=a() id=x class>onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<!doctype html><title>t</title><body style=color:red onclick=a() id=x class>onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color:red" javascript/event-handler:"a()"
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","removeEmptyAttributes":true}: code

```
<!doctype html><title>t</title><body style=color:red onclick=a() id=x>onetwo
</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","removeEmptyAttributes":true}: offers

```
css/block-contents:"color:red" javascript/event-handler:"a()"
```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><body style=color:red onclick=a() id=x>one<body class="">two

```
