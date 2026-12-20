## tokenizes: tokens

```
attr[8,12|14,33|13,14|33,34]" open[0,35|1,7] text[35,40] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,49] name="script" name[1,7] content[35,40] startTag[0,35] endTag[40,49]
        attributes: Attribute[8,34] name="type" value="text/x-template" name[8,12] value[14,33]
        childNodes: Text[35,40] value="  x  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text&#47;x-template">  x  </script>
```

## prints {"mode":"minify"}: code

```
<script type=text/x-template>  x  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<script type=text/x-template>  x  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=text/x-template>  x  </script>
```
