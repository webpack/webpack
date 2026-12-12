## tokenizes: tokens

```
attr[8,12|14,41|13,14|41,42]" open[0,43|1,7] text[43,59] close[59,68|61,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,68] name="script" name[1,7] content[43,59] startTag[0,43] endTag[59,68]
        attributes: Attribute[8,42] name="type" value="application/ld+json" name[8,12] value[14,41]
        childNodes: Text[43,59] value="  { \"a\" :  1 }  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,43]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application&#47;ld&#43;json">  { "a" :  1 }  </script>
```

## prints {"mode":"minify"}: code

```
<script type=application/ld+json>  { "a" :  1 }  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/ld+json>{"a":1}</script>
```
