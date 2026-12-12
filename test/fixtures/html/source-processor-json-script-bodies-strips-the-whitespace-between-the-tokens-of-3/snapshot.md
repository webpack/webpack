## tokenizes: tokens

```
attr[8,12|14,38|13,14|38,39]" open[0,40|1,7] text[40,59] close[59,68|61,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,68] name="script" name[1,7] content[40,59] startTag[0,40] endTag[59,68]
        attributes: Attribute[8,39] name="type" value="application/vnd.api+json" name[8,12] value[14,38]
        childNodes: Text[40,59] value="{ \"a\" : [ 1 , 2 ] }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,40]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/vnd.api+json">{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/vnd.api+json>{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/vnd.api+json>{"a":[1,2]}</script>
```
