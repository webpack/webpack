## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,55] close[55,64|57,63] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,64] name="script" name[1,7] content[32,55] startTag[0,32] endTag[55,64]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,55] value="{ \"a\" : \"</noscript>\" }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json">{ "a" : "</noscript>" }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "a" : "</noscript>" }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":\"</noscript>\"}"}}}: code

```
<script type=application/json>{ "a" : "</noscript>" }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=application/json>{ "a" : "</noscript>" }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : \"</noscript>\" }"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":\"</noscript></noscript>\"}"}}}: code

```
<script type=application/json>{ "a" : "</noscript>" }</script>
```
