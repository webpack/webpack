## tokenizes: tokens

```
attr[8,12|14,35|13,14|35,36]" open[0,37|1,7] text[37,48] close[48,57|50,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,57] name="script" name[1,7] content[37,48] startTag[0,37] endTag[48,57]
        attributes: Attribute[8,36] name="type" value=" APPLICATION/LD+JSON " name[8,12] value[14,35]
        childNodes: Text[37,48] value="{ \"a\" : 1 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type=" APPLICATION/LD+JSON ">{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=" APPLICATION/LD+JSON ">{"a":1}</script>
```
