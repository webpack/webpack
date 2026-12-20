## tokenizes: tokens

```
warning[8,9]:unexpected-solidus-in-tag attr[8,15|17,25|16,17|25,26]" open[0,27|1,7] text[27,28] close[28,37|30,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="button" name[1,7] content[27,28] startTag[0,27] endTag[28,37]
        attributes: Attribute[8,26] name="onclick" value="foo( 1 )" name[8,15] value[17,25]
        childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[8,9]:unexpected-solidus-in-tag warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button/onclick="foo( 1 )">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"foo(1)"}},"print":"processAsync"}: code

```
<button onclick=foo(1)>x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","print":"processAsync"}: code

```
<button onclick="foo( 1 )">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","print":"processAsync"}: offers

```
javascript/event-handler:"foo( 1 )"
```
