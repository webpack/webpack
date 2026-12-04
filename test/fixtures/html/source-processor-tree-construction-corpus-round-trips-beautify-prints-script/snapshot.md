## tokenizes: tokens

```
open[0,8|1,7] error[12,12]:eof-in-script-html-comment-like-text text[8,12] end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,12] name="script" name[1,7] content[8,12] startTag[0,8]
        childNodes: Text[8,12] value="<!--"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[12,12]:eof-in-script-html-comment-like-text warning[12,12]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<script><!--</script>
```

## prints {"mode":"beautify"}: code

```
<script><!--</script>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,12] name="script" name[1,7] content[8,12] startTag[0,8]
        childNodes: Text[8,12] value="<!--"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[12,12]:eof-in-script-html-comment-like-text warning[12,12]:expected-named-closing-tag-but-got-eof
```
