## tokenizes: tokens

```
attr[8,15|17,30|16,17|30,31]" open[0,32|1,7] text[32,33] close[33,42|35,41] end=42
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="button" name[1,7] content[32,33] startTag[0,32] endTag[33,42]
        attributes: Attribute[8,31] name="onclick" value="var = broken(" name[8,15] value[17,30]
        childNodes: Text[32,33] value="x"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<button onclick="var = broken(">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<button onclick="var = broken(">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick="var = broken(">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"var = broken("
```
