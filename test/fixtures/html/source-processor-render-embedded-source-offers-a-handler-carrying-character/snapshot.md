## tokenizes: tokens

```
attr[8,15|17,34|16,17|34,35]" open[0,36|1,7] text[36,37] close[37,46|39,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="button" name[1,7] content[36,37] startTag[0,36] endTag[37,46]
        attributes: Attribute[8,35] name="onclick" value="a&&b( 1 )" name[8,15] value[17,34]
        childNodes: Text[36,37] value="x"
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button onclick="a&amp;&amp;b( 1 )">x</button>
```

## prints {"mode":"minify"}: code

```
<button onclick="a&&b( 1 )">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<button onclick="a&&b( 1 )">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick="a&&b( 1 )">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"a&&b( 1 )"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"a&&b(1)"}}}: code

```
<button onclick=a&&b(1)>x</button>
```
