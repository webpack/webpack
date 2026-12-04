## tokenizes: tokens

```
open[0,8|1,7] text[8,25] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,25] name="script" name[1,7] content[8,25] startTag[0,8]
        childNodes: Text[8,25] value="<!--<script>--->x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[25,25]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<script><!--<script>--->x</script>
```

## prints {"mode":"beautify"}: code

```
<script><!--<script>--->x</script>
```
