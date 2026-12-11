## tokenizes: tokens

```
attr[8,12|14,35|13,14|35,36]" open[0,37|1,7] text[37,42] close[42,51|44,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,51] name="script" name[1,7] content[37,42] startTag[0,37] endTag[42,51]
        attributes: Attribute[8,36] name="type" value=" TEXT/X-TEMPLATE " name[8,12] value[14,35]
        childNodes: Text[37,42] value="  x  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type=" TEXT&#47;X-TEMPLATE ">  x  </script>
```

## prints {"mode":"minify"}: code

```
<script type=" TEXT/X-TEMPLATE ">  x  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=" TEXT/X-TEMPLATE ">  x  </script>
```
