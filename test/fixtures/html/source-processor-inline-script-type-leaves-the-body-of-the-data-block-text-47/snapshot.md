## tokenizes: tokens

```
attr[8,12|14,27|13,14|27,28]" open[0,29|1,7] text[29,47] close[47,56|49,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,56] name="script" name[1,7] content[29,47] startTag[0,29] endTag[47,56]
        attributes: Attribute[8,28] name="type" value="text/yaml" name[8,12] value[14,27]
        childNodes: Text[29,47] value="  <div> x </div>  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text&#47;yaml">  <div> x </div>  </script>
```

## prints {"mode":"minify"}: code

```
<script type=text/yaml>  <div> x </div>  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=text/yaml>  <div> x </div>  </script>
```
