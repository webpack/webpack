## tokenizes: tokens

```
attr[8,12|14,33|13,14|33,34]" open[0,35|1,7] text[35,54] close[54,63|56,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,63] name="script" name[1,7] content[35,54] startTag[0,35] endTag[54,63]
        attributes: Attribute[8,34] name="type" value="application/ld+json" name[8,12] value[14,33]
        childNodes: Text[35,54] value="{ \"a\" : [ 1 , 2 ] }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/ld+json">{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/ld+json>{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/ld+json>{"a":[1,2]}</script>
```
