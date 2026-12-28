## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,11|5,10] close[11,19|13,18] open[19,26|20,25] text[26,31] open[31,34|32,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="p" name[1,2] content[3,34] startTag[0,3]
        childNodes[0]: Text[3,4] value="'"
        childNodes[1]: Element[4,19] name="style" name[5,10] content[11,11] startTag[4,11] endTag[11,19]
        childNodes[2]: Text[26,31] value="&"
        childNodes[3]: Element[31,34] name="p" name[32,33] content[34,34] startTag[31,34]
        childNodes[4]: Element[19,34] name="table" name[20,25] content[26,34] startTag[19,26]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[26,31]:unexpected-character-implies-table-voodoo warning[31,34]:unexpected-start-tag-implies-table-voodoo warning[34,34]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p>'<style></style><table>&amp;<p></p></table></p>
```

## prints {"mode":"minify"}: code

```
<p>'<style></style><table>&<p></p></table>
```

## prints {"mode":"copy"}: code

```
<p>'<style></style><table>&amp;<p>
```
