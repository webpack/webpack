## tokenizes: tokens

```
attr[6,14|16,22|15,16|22,23]" open[0,24|1,5] text[24,25] close[25,32|27,31] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,32] name="body" name[1,5] content[24,25] startTag[0,24] endTag[25,32]
      attributes: Attribute[6,23] name="onunload" value="a( 1 )" name[6,14] value[16,22]
      childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body onunload="a( 1 )">x</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<body onunload="a( 1 )">x</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<body onunload="a( 1 )">x</body>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"a( 1 )"
```
