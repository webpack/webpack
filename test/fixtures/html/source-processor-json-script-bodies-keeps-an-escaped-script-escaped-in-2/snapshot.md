## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,54] close[54,63|56,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,63] name="script" name[1,7] content[32,54] startTag[0,32] endTag[54,63]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,54] value="{ \"a\" : \"<\\/script>\" }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json">{ "a" : "<\/script>" }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "a" : "<\/script>" }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/json>{"a":"<\/script>"}</script>
```
