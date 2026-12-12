## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,14] open[14,18|15,17] text[18,19] close[19,27|21,26] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="pre" name[1,4] content[5,27] startTag[0,5] endTag[27,33]
        childNodes[0]: Text[12,14] value="\nx"
        childNodes[1]: Element[5,27] name="table" name[6,11] content[12,19] startTag[5,12] endTag[19,27]
          childNodes: Element[14,27] name="tbody" name[15,17] content[18,27]
            childNodes: Element[14,27] name="tr" name[15,17] content[18,27]
              childNodes: Element[14,27] name="td" name[15,17] content[18,27] startTag[14,18]
                childNodes: Text[18,19] value="y"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,18]:unexpected-cell-in-table-body
```

## prints {"mode":"beautify"}: code

```
<pre>

x<table><td>y</td></table></pre>
```

## prints {"mode":"minify"}: code

```
<pre>

x<table><td>y</table></pre>
```

## prints {"mode":"copy"}: code

```
<pre><table>
x<td>y</table></pre>
```
