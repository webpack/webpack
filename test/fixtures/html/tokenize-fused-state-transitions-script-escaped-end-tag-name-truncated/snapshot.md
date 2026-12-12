## tokenizes: tokens

```
open[0,8|1,7] error[18,18]:eof-in-script-html-comment-like-text text[8,13] close[13,18|15,18] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,18] name="script" name[1,7] content[8,18] startTag[0,8]
        childNodes: Text[8,18] value="<!--x</scr"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[18,18]:eof-in-script-html-comment-like-text warning[18,18]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script><!--x</scr</script>
```

## prints {"mode":"copy"}: code

```
<script><!--x</scr
```
