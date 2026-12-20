## tokenizes: tokens

```
attr[8,12|14,35|13,14|35,36]" open[0,37|1,7] text[37,53] close[53,62|55,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,62] name="script" name[1,7] content[37,53] startTag[0,37] endTag[53,62]
        attributes: Attribute[8,36] name="type" value="application/json " name[8,12] value[14,35]
        childNodes: Text[37,53] value="  { \"a\" :  1 }  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/json&#32;">  { "a" :  1 }  </script>
```

## prints {"mode":"minify"}: code

```
<script type="application/json ">  { "a" :  1 }  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type="application/json ">{"a":1}</script>
```
