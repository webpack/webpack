## tokenizes: tokens

```
attr[8,15|17,35|16,17|35,36]" open[0,37|1,7] text[37,38] close[38,47|40,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="button" name[1,7] content[37,38] startTag[0,37] endTag[38,47]
        attributes: Attribute[8,36] name="onclick" value="f( \"a\" )" name[8,15] value[17,35]
        childNodes: Text[37,38] value="x"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button onclick="f( &quot;a&quot; )">x</button>
```

## prints {"mode":"minify"}: code

```
<button onclick='f( "a" )'>x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"f(\"a\")"}}}: code

```
<button onclick='f("a")'>x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick='f( "a" )'>x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f( \"a\" )"
```

## prints {"mode":"copy"}: code

```
<button onclick="f( &quot;a&quot; )">x</button>
```
