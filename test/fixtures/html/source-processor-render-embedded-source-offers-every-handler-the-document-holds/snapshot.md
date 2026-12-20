## tokenizes: tokens

```
attr[3,10|12,18|11,12|18,19]" open[0,20|1,2] text[20,21] close[21,25|23,24] attr[28,35|37,43|36,37|43,44]" open[25,45|26,27] text[45,46] close[46,50|48,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="p" name[1,2] content[20,21] startTag[0,20] endTag[21,25]
        attributes: Attribute[3,19] name="onclick" value="f( 1 )" name[3,10] value[12,18]
        childNodes: Text[20,21] value="a"
      childNodes[1]: Element[25,50] name="p" name[26,27] content[45,46] startTag[25,45] endTag[46,50]
        attributes: Attribute[28,44] name="onclick" value="f( 1 )" name[28,35] value[37,43]
        childNodes: Text[45,46] value="b"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p onclick="f( 1 )">a</p><p onclick="f( 1 )">b</p>
```

## prints {"mode":"minify"}: code

```
<p onclick="f( 1 )">a<p onclick="f( 1 )">b
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<p onclick="f( 1 )">a<p onclick="f( 1 )">b
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p onclick="f( 1 )">a<p onclick="f( 1 )">b
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f( 1 )" javascript/event-handler:"f( 1 )"
```
