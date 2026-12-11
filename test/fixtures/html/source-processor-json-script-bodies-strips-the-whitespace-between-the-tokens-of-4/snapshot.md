## tokenizes: tokens

```
attr[8,12|14,23|13,14|23,24]" open[0,25|1,7] text[25,44] close[44,53|46,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,53] name="script" name[1,7] content[25,44] startTag[0,25] endTag[44,53]
        attributes: Attribute[8,24] name="type" value="importmap" name[8,12] value[14,23]
        childNodes: Text[25,44] value="{ \"a\" : [ 1 , 2 ] }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="importmap">{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify"}: code

```
<script type=importmap>{ "a" : [ 1 , 2 ] }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=importmap>{"a":[1,2]}</script>
```
