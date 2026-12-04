## tokenizes: tokens

```
attr[3,10|12,22|11,12|22,23]" open[0,24|1,2] text[24,25] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="p" name[1,2] content[24,25] startTag[0,24] endTag[25,29]
        attributes: Attribute[3,23] name="onclick" value="  f( 1 )  " name[3,10] value[12,22]
        childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p onclick="  f( 1 )  ">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"decline"}: code

```
<p onclick="  f( 1 )  ">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p onclick="  f( 1 )  ">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"  f( 1 )  "
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"f(1)"}}}: code

```
<p onclick=f(1)>x
```
