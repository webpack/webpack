## tokenizes: tokens

```
attr[3,7|9,66|8,9|66,67]" open[0,68|1,2] text[68,69] close[69,73|71,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,73] name="a" name[1,2] content[68,69] startTag[0,68] endTag[69,73]
        attributes: Attribute[3,67] name="href" value="data:application/json;charset=utf-8,{ \"a\" : 1 }" name[3,7] value[9,66]
        childNodes: Text[68,69] value="x"
```

## parses: errors

```
warning[0,68]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href='data:application/json;charset=utf-8,{ "a" : 1 }'>x</a>
```

## prints {"mode":"minify"}: code

```
<a href='data:application/json;charset=utf-8,{ "a" : 1 }'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":1}"}}}: code

```
<a href='data:application/json;charset=utf-8,{"a":1}'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<a href='data:application/json;charset=utf-8,{ "a" : 1 }'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : 1 }"
```

## prints {"mode":"copy"}: code

```
<a href="data:application/json;charset=utf-8,{ &quot;a&quot; : 1 }">x</a>
```
