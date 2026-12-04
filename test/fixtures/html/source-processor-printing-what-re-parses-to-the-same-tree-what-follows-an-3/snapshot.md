## tokenizes: tokens

```
open[0,8|1,7] error[32,32]:eof-in-script-html-comment-like-text text[8,32] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,32] name="script" name[1,7] content[8,32] startTag[0,8]
        childNodes: Text[8,32] value="<!--<script>a</scripts>-"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag error[32,32]:eof-in-script-html-comment-like-text warning[32,32]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<script><!--<script>a</scripts>-
```

## prints {"mode":"beautify"}: code

```
<script><!--<script>a</scripts>-
```
