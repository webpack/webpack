## tokenizes: tokens

```
open[0,5|1,4] open[5,15|6,14] open[15,18|16,17] text[18,19] close[19,23|21,22] close[23,34|25,33] close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="div" name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[5,34] name="template" name[6,14] content[15,23] startTag[5,15] endTag[23,34]
          content: DocumentFragment[0,0]
            childNodes: Element[15,23] name="p" name[16,17] content[18,19] startTag[15,18] endTag[19,23]
              childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><template><p>x</p></template></div>
```

## prints {"mode":"minify"}: code

```
<div><template><p>x</template></div>
```
