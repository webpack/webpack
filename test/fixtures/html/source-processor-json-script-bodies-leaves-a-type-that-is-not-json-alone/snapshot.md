## tokenizes: tokens

```
attr[8,12|14,27|13,14|27,28]" open[0,29|1,7] text[29,40] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,49] name="script" name[1,7] content[29,40] startTag[0,29] endTag[40,49]
        attributes: Attribute[8,28] name="type" value="text/template" name[8,12] value[14,27]
        childNodes: Text[29,40] value="{ \"a\" : 1 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/template">{ "a" : 1 }</script>
```

## prints {"mode":"minify"}: code

```
<script type=text/template>{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=text/template>{ "a" : 1 }</script>
```
