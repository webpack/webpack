## tokenizes: tokens

```
open[0,8|1,7] error[21,21]:eof-in-script-html-comment-like-text text[8,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,21] name="script" name[1,7] content[8,21] startTag[0,8]
        childNodes: Text[8,21] value="<!-- unclosed"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[21,21]:eof-in-script-html-comment-like-text warning[21,21]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script><!-- unclosed</script>
```

## prints {"mode":"copy"}: code

```
<script><!-- unclosed
```
