## tokenizes: tokens

```
open[0,5|1,4] text[5,18] close[18,24|20,23] open[24,34|25,33] text[34,45] close[45,56|47,55] open[56,59|57,58] text[59,67] close[67,71|69,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="pre" name[1,4] content[5,18] startTag[0,5] endTag[18,24]
        childNodes: Text[5,18] value="  keep\n  me  "
      childNodes[1]: Element[24,56] name="textarea" name[25,33] content[34,45] startTag[24,34] endTag[45,56]
        childNodes: Text[34,45] value="  and  me  "
      childNodes[2]: Element[56,71] name="p" name[57,58] content[59,67] startTag[56,59] endTag[67,71]
        childNodes: Text[59,67] value="a < b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre>  keep
  me  </pre><textarea>  and  me  </textarea><p>a &lt; b</p>
```

## prints {"mode":"minify"}: code

```
<pre>  keep
  me  </pre><textarea>  and  me  </textarea><p>a < b
```
