## tokenizes: tokens

```
attr[3,7|9,69|8,9|69,70]" open[0,71|1,2] text[71,72] close[72,76|74,75] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,76] name="a" name[1,2] content[71,72] startTag[0,71] endTag[72,76]
        attributes: Attribute[3,70] name="href" value="data:application/json,{ \"a\" : \"'\" }" name[3,7] value[9,69]
        childNodes: Text[71,72] value="x"
```

## parses: errors

```
warning[0,71]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="data:application/json,{ &quot;a&quot; : &quot;'&quot; }">x</a>
```

## prints {"mode":"minify"}: code

```
<a href='data:application/json,{ "a" : "&#39;" }'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<a href='data:application/json,{ "a" : "&#39;" }'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<a href='data:application/json,{ "a" : "&#39;" }'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : \"'\" }"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":\"'\"}"}}}: code

```
<a href='data:application/json,{"a":"&#39;"}'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":\"#\"}"}}}: code

```
<a href='data:application/json,{"a":"%23"}'>x</a>
```

## prints {"mode":"copy"}: code

```
<a href="data:application/json,{ &quot;a&quot; : &quot;&apos;&quot; }">x</a>
```
