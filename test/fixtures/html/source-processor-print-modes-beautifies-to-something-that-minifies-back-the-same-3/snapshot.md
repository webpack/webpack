## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] text[10,16] close[16,22|18,21] open[22,32|23,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,51|42,50] close[51,57|53,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="div" name[1,4] content[5,51] startTag[0,5] endTag[51,57]
        childNodes[0]: Element[5,22] name="pre" name[6,9] content[10,16] startTag[5,10] endTag[16,22]
          childNodes: Text[10,16] value="\nkeep"
        childNodes[1]: Element[22,51] name="template" name[23,31] content[32,40] startTag[22,32] endTag[40,51]
          content: DocumentFragment[0,0]
            childNodes: Element[32,40] name="p" name[33,34] content[35,36] startTag[32,35] endTag[36,40]
              childNodes: Text[35,36] value="t"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><pre>

keep</pre><template><p>t</p></template></div>
```

## prints {"mode":"minify"}: code

```
<div><pre>

keep</pre><template><p>t</template></div>
```
