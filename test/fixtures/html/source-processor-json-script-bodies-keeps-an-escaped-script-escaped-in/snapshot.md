## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,63] close[63,72|65,71] end=72
```

## parses: tree

```
Document[0,72]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,72] name="script" name[1,7] content[32,63] startTag[0,32] endTag[63,72]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,63] value="{ \"a\" : \"\\u003c/script\\u003e\" }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json">{ "a" : "\u003c/script\u003e" }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "a" : "\u003c/script\u003e" }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/json>{"a":"\u003c/script\u003e"}</script>
```
