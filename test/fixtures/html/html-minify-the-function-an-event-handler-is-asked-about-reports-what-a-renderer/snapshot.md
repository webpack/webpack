## tokenizes: tokens

```
attr[3,10|12,25|11,12|25,26]" open[0,27|1,2] text[27,28] close[28,32|30,31] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="p" name[1,2] content[27,28] startTag[0,27] endTag[28,32]
        attributes: Attribute[3,26] name="onclick" value="var = broken(" name[3,10] value[12,25]
        childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p onclick="var = broken(">x
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"},"renderEmbeddedSource":"throws"}: code

```
<p onclick="var = broken(">x
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"},"renderEmbeddedSource":"throws"}: minimizer

```
{"errors":["Error: renderer throws"]}
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"},"renderEmbeddedSource":"offers"}: code

```
<p onclick="var = broken(">x
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"},"renderEmbeddedSource":"offers"}: minimizer

```
{}
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"},"renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"var = broken("
```
