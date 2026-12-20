## tokenizes: tokens

```
attr[8,12|14,33|13,14|33,34]" open[0,35|1,7] text[35,53] close[53,62|55,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,62] name="script" name[1,7] content[35,53] startTag[0,35] endTag[53,62]
        attributes: Attribute[8,34] name="type" value="text/x-template" name[8,12] value[14,33]
        childNodes: Text[35,53] value="  <div> x </div>  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text&#47;x-template">  <div> x </div>  </script>
```

## prints {"mode":"minify"}: code

```
<script type=text/x-template>  <div> x </div>  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=text/x-template>  <div> x </div>  </script>
```
