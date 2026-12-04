## tokenizes: tokens

```
open[0,8|1,7] error[30,30]:eof-in-script-html-comment-like-text text[8,30] end=30
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="script" name[1,7] content[8,30] startTag[0,8]
        childNodes: Text[8,30] value="<!--<script></script>x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[30,30]:eof-in-script-html-comment-like-text warning[30,30]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<script><!--<script></script>x</script>
```

## prints {"mode":"beautify"}: code

```
<script><!--<script></script>x</script>
```
