## tokenizes: tokens

```
attr[8,12|14,30|13,14|30,31]" open[0,32|1,7] text[32,47] close[47,56|49,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,56] name="script" name[1,7] content[32,47] startTag[0,32] endTag[47,56]
        attributes: Attribute[8,31] name="type" value="application/json" name[8,12] value[14,30]
        childNodes: Text[32,47] value="{ \"a\" : \" x \" }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json">{ "a" : " x " }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/json>{ "a" : " x " }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/json>{"a":" x "}</script>
```
