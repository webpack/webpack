## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] text[10,13] close[13,20|15,19] text[20,21] open[21,33|22,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="p" name[1,2] content[3,33] startTag[0,3]
        childNodes[0]: Text[10,13] value="0 \n"
        childNodes[1]: Element[21,33] name="figcaption" name[22,32] content[33,33] startTag[21,33]
        childNodes[2]: Element[3,33] name="table" name[4,9] content[10,33] startTag[3,10]
          childNodes: Text[20,21] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-character-implies-table-voodoo warning[11,12]:unexpected-character-implies-table-voodoo warning[12,13]:unexpected-character-implies-table-voodoo warning[13,20]:unexpected-end-tag-implies-table-voodoo warning[13,20]:unexpected-end-tag warning[21,33]:unexpected-start-tag-implies-table-voodoo warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><table>0 
</main>
<figcaption>
```

## prints {"mode":"beautify"}: code

```
<p><table>0 
</main>
<figcaption>
```
