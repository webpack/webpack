## tokenizes: tokens

```
open[0,8|1,7] error[14,14]:eof-in-script-html-comment-like-text text[8,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,14] name="script" name[1,7] content[8,14] startTag[0,8]
        childNodes: Text[8,14] value="<!--</"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[14,14]:eof-in-script-html-comment-like-text warning[14,14]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script><!--</</script>
```

## prints {"mode":"copy"}: code

```
<script><!--</
```
