## tokenizes: tokens

```
open[0,7|1,6] attr[12,15|16,17] open[7,18|8,11] open[18,21|19,20] open[21,29|22,28] error[41,41]:eof-in-script-html-comment-like-text text[29,41] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,18] name="img" selfClosing name[8,11] content[18,18] startTag[7,18]
        attributes: Attribute[12,17] name="src" value="x" name[12,15] value[16,17]
      childNodes[1]: Element[18,41] name="p" name[19,20] content[21,41] startTag[18,21]
        childNodes: Element[21,41] name="script" name[22,28] content[29,41] startTag[21,29]
          childNodes: Text[29,41] value="<!--<script>"
      childNodes[2]: Element[0,41] name="table" name[1,6] content[7,41] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,18]:unexpected-start-tag-implies-table-voodoo warning[18,21]:unexpected-start-tag-implies-table-voodoo error[41,41]:eof-in-script-html-comment-like-text warning[41,41]:expected-named-closing-tag-but-got-eof warning[41,41]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><img src=x><p><script><!--<script>
```
