## tokenizes: tokens

```
open[0,8|1,7] error[13,13]:eof-in-script-html-comment-like-text text[8,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,13] name="script" name[1,7] content[8,13] startTag[0,8]
        childNodes: Text[8,13] value="<!--<"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[13,13]:eof-in-script-html-comment-like-text warning[13,13]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script><!--<</script>
```

## prints {"mode":"copy"}: code

```
<script><!--<
```
