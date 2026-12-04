## tokenizes: tokens

```
attr[3,10|12,18|11,12|18,19]" open[0,20|1,2] text[20,21] close[21,25|23,24] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="p" name[1,2] content[20,21] startTag[0,20] endTag[21,25]
        attributes: Attribute[3,19] name="onclick" value="f( 1 )" name[3,10] value[12,18]
        childNodes: Text[20,21] value="x"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p onclick="f( 1 )">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"decline"}: code

```
<p onclick="f( 1 )">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p onclick="f( 1 )">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f( 1 )"
```
