## tokenizes: tokens

```
attr[8,12|14,47|13,14|47,48]' open[0,49|1,7] close[49,58|51,57] end=58
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="object" name[1,7] content[49,49] startTag[0,49] endTag[49,58]
        attributes: Attribute[8,48] name="data" value="data:application/json,{ \"a\" : 1 }" name[8,12] value[14,47]
```

## parses: errors

```
warning[0,49]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<object data='data:application/json,{ "a" : 1 }'></object>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":1}"},"async":true}}: code

```
<object data='data:application/json,{"a":1}'></object>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<object data='data:application/json,{ "a" : 1 }'></object>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : 1 }"
```
