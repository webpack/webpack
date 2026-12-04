## tokenizes: tokens

```
open[0,8|1,7] error[22,22]:eof-in-script-html-comment-like-text text[8,22] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,22] name="script" name[1,7] content[8,22] startTag[0,8]
        childNodes: Text[8,22] value="<!--<scripts>x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[22,22]:eof-in-script-html-comment-like-text warning[22,22]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<script><!--<scripts>x</script>
```

## prints {"mode":"beautify"}: code

```
<script><!--<scripts>x</script>
```
