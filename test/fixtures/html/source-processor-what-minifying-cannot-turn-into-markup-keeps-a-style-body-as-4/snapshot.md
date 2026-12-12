## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,43] close[43,52|45,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,52] name="script" name[1,7] content[32,43] startTag[0,32] endTag[43,52]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,43] value="{ \"a\" : 1 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json">{ "a" : 1 }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"json":"{\"a\":\"</noscript>\"}"}}}: code

```
<script type=application/json>{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=application/json>{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
json:"{ \"a\" : 1 }"
```
