## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] error[29,29]:eof-in-script-html-comment-like-text text[11,29] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="p" name[1,2] content[3,25] startTag[0,3] endTag[25,29]
        childNodes: Element[3,29] name="script" name[4,10] content[11,29] startTag[3,11]
          childNodes: Text[11,29] value="<!--<SCRIPT/>x</p>"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag error[29,29]:eof-in-script-html-comment-like-text warning[29,29]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><script><!--<SCRIPT/>x</p>
```

## prints {"mode":"beautify"}: code

```
<p><script><!--<SCRIPT/>x</p>
```
