## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] open[6,13|7,12] text[13,24] close[24,32|26,31] warning[33,34]:invalid-first-character-of-tag-name text[32,33] open[33,40|34,39] text[40,41] open[41,51|42,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="p" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[3,51] name="p" name[4,5] content[6,51] startTag[3,6]
        childNodes[0]: Element[6,32] name="style" name[7,12] content[13,24] startTag[6,13] endTag[24,32]
          childNodes: Text[13,24] value="</textarea>"
        childNodes[1]: Text[32,33] value="<="
        childNodes[2]: Element[41,51] name="textarea" name[42,50] content[51,51] startTag[41,51]
        childNodes[3]: Element[33,51] name="table" name[34,39] content[40,51] startTag[33,40]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[33,34]:invalid-first-character-of-tag-name warning[40,41]:unexpected-character-implies-table-voodoo warning[41,51]:unexpected-start-tag-implies-table-voodoo warning[51,51]:expected-named-closing-tag-but-got-eof warning[51,51]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p></p><p
  ><style></textarea></style>&lt;=<textarea></textarea><table></table></p
>
```

## prints {"mode":"minify"}: code

```
<p><p><style></textarea></style><=<textarea></textarea><table></table>
```

## prints {"mode":"copy"}: code

```
<p><p><style></textarea></style><<table>=<textarea>
```
