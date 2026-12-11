## tokenizes: tokens

```
open[0,5|1,4] text[5,7] close[7,13|9,12] open[13,20|14,19] close[20,28|22,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="pre" name[1,4] content[5,7] startTag[0,5] endTag[7,13]
        childNodes: Text[5,7] value="\n"
      childNodes[1]: Element[13,28] name="table" name[14,19] content[20,20] startTag[13,20] endTag[20,28]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre>

</pre><table></table>
```
