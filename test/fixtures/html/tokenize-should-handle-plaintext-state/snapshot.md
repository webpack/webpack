## tokenizes: tokens

```
open[0,5|1,4] open[5,16|6,15] text[16,36] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="div" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes: Element[5,36] name="plaintext" name[6,15] content[16,36] startTag[5,16]
          childNodes: Text[16,36] value="<p>ignored</p></div>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[36,36]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div><plaintext><p>ignored</p></div>
```
