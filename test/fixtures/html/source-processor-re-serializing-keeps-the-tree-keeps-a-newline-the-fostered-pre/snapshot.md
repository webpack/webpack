## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] open[12,18|13,17] text[18,19] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,19] name="pre" name[8,11] content[12,19] startTag[7,12]
        childNodes: Text[18,19] value="\n"
      childNodes[1]: Element[0,19] name="table" name[1,6] content[7,19] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,12]:unexpected-start-tag-implies-table-voodoo warning[12,18]:unexpected-start-tag-implies-table-voodoo warning[12,18]:unexpected-start-tag-ignored warning[18,19]:unexpected-character-implies-table-voodoo warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<pre>

</pre><table></table>
```

## prints {"mode":"beautify"}: code

```
<pre>

</pre><table></table>
```
