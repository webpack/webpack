## tokenizes: tokens

```
attr[8,12|14,33|13,14|33,34]" open[0,35|1,7] text[35,66] close[66,75|68,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,75] name="script" name[1,7] content[35,66] startTag[0,35] endTag[66,75]
        attributes: Attribute[8,34] name="type" value="application/ld+json" name[8,12] value[14,33]
        childNodes: Text[35,66] value="{ \"a\" : \"\\u003c/script\\u003e\" }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/ld+json">{ "a" : "\u003c/script\u003e" }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/ld+json>{ "a" : "\u003c/script\u003e" }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/ld+json>{"a":"\u003c/script\u003e"}</script>
```
