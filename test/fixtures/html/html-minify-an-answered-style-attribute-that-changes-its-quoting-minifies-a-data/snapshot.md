## tokenizes: tokens

```
attr[3,8|10,67|9,10|67,68]" open[0,69|1,2] text[69,70] close[70,74|72,73] end=74
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,74] name="p" name[1,2] content[69,70] startTag[0,69] endTag[70,74]
        attributes: Attribute[3,68] name="style" value="background:url('data:text/css,  .q  {  color : red  }  ')" name[3,8] value[10,67]
        childNodes: Text[69,70] value="x"
```

## parses: errors

```
warning[0,69]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style="background:url('data:text/css,  .q  {  color : red  }  ')">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"background:url(data:text/css,.q{color:red})"}}}: code

```
<p style=background:url(data:text/css,.q{color:red})>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p style='background:url("data:text/css,  .q  {  color : red  }  ")'>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"background:url('data:text/css,  .q  {  color : red  }  ')"
```
