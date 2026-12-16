## tokenizes: tokens

```
attr[3,7|9,48|8,9|48,49]" open[0,50|1,2] text[50,51] close[51,55|53,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,55] name="a" name[1,2] content[50,51] startTag[0,50] endTag[51,55]
        attributes: Attribute[3,49] name="href" value="data:application/json,{\"a\":1}" name[3,7] value[9,48]
        childNodes: Text[50,51] value="x"
```

## parses: errors

```
warning[0,50]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```

## prints {"mode":"minify"}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{\"a\":1}"
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":1}   "}}}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```

## prints {"mode":"copy"}: code

```
<a href="data:application/json,{&quot;a&quot;:1}">x</a>
```
