## tokenizes: tokens

```
open[0,3|1,2] open[3,13|4,12] open[13,21|14,20] close[21,32|23,31] open[32,35|33,34] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="a" name[1,2] content[3,35] startTag[0,3]
        childNodes[0]: Element[3,32] name="template" name[4,12] content[13,21] startTag[3,13] endTag[21,32]
          content: DocumentFragment[0,0]
            childNodes: Element[13,21] name="applet" name[14,20] content[21,21] startTag[13,21]
        childNodes[1]: Element[32,35] name="a" name[33,34] content[35,35] startTag[32,35]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[21,32]:end-tag-too-early warning[35,35]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<a><template><applet></template><a>
```

## prints {"mode":"beautify"}: code

```
<a><template><applet></template><a>
```
