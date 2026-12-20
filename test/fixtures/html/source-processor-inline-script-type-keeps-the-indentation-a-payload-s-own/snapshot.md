## tokenizes: tokens

```
attr[8,12|14,23|13,14|23,24]" open[0,25|1,7] text[25,46] close[46,55|48,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,55] name="script" name[1,7] content[25,46] startTag[0,25] endTag[46,55]
        attributes: Attribute[8,24] name="type" value="text/yaml" name[8,12] value[14,23]
        childNodes: Text[25,46] value="\n    a: 1\n    b: 2\n  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/yaml">
    a: 1
    b: 2
  </script>
```

## prints {"mode":"minify"}: code

```
<script type=text/yaml>
    a: 1
    b: 2
  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=text/yaml>
    a: 1
    b: 2
  </script>
```
