## tokenizes: tokens

```
attr[3,10|12,13|11,12|13,14]" open[0,15|1,2] text[15,16] close[16,20|18,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="p" name[1,2] content[15,16] startTag[0,15] endTag[16,20]
        attributes: Attribute[3,14] name="onclick" value="x" name[3,10] value[12,13]
        childNodes: Text[15,16] value="a"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p onclick="x">a</p>
```

## prints {"mode":"minify"}: code

```
<p onclick=x>a
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"x;"}}}: code

```
<p onclick=x>a
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p onclick=x>a
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"x"
```
