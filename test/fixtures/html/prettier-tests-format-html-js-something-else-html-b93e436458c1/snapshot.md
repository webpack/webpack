## tokenizes: tokens

```
attr[8,12|14,27|13,14|27,28]" open[0,29|1,7] text[29,48] close[48,57|50,56] text[57,58] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,57] name="script" name[1,7] content[29,48] startTag[0,29] endTag[48,57]
        attributes: Attribute[8,28] name="type" value="text/template" name[8,12] value[14,27]
        childNodes: Text[29,48] value="\n <div>\n    </div>\n"
      childNodes[1]: Text[57,58] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/template">
 <div>
    </div>
</script>

```

## prints {"mode":"minify"}: code

```
<script type=text/template>
 <div>
    </div>
</script>
```
