## tokenizes: tokens

```
attr[3,5|7,8|6,7|8,9]" open[0,10|1,2] text[10,11] close[11,15|13,14] open[15,25|16,24] open[25,33|26,32] error[92,92]:eof-in-script-html-comment-like-text text[33,92] end=92
```

## parses: tree

```
Document[0,92]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[10,11] startTag[0,10] endTag[11,15]
        attributes: Attribute[3,9] name="id" value="a" name[3,5] value[7,8]
        childNodes: Text[10,11] value="x"
      childNodes[1]: Element[15,92] name="noscript" name[16,24] content[25,92] startTag[15,25]
        childNodes: Element[25,92] name="script" name[26,32] content[33,92] startTag[25,33]
          childNodes: Text[33,92] value="<!--<script></noscript><a href=\"x\"></script><b id=\"y\">z</b>"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag error[92,92]:eof-in-script-html-comment-like-text warning[92,92]:expected-named-closing-tag-but-got-eof warning[92,92]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p id="a">x</p><noscript><script><!--<script></noscript><a href="x"></script><b id="y">z</b>
```

## prints {"mode":"minify"}: code

```
<p id=a>x</p><noscript><script><!--<script></noscript><a href="x"></script><b id="y">z</b>
```
