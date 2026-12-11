## tokenizes: tokens

```
attr[8,12|14,31|13,14|31,32]" open[0,33|1,7] text[33,51] close[51,60|53,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,60] name="script" name[1,7] content[33,51] startTag[0,33] endTag[51,60]
        attributes: Attribute[8,32] name="type" value="unknown/thing" name[8,12] value[14,31]
        childNodes: Text[33,51] value="  <div> x </div>  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="unknown&#47;thing">  <div> x </div>  </script>
```

## prints {"mode":"minify"}: code

```
<script type=unknown/thing>  <div> x </div>  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=unknown/thing>  <div> x </div>  </script>
```
