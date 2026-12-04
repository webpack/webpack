## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] text[11,12] close[12,18|14,17] text[18,19] open[19,22|20,21] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="dt" name[1,3] content[4,22] startTag[0,4]
        childNodes[0]: Text[18,19] value="x"
        childNodes[1]: Element[19,22] name="p" name[20,21] content[22,22] startTag[19,22]
        childNodes[2]: Element[4,22] name="table" name[5,10] content[11,22] startTag[4,11]
          childNodes: Text[11,12] value=" "
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[12,18]:unexpected-end-tag-implies-table-voodoo warning[12,18]:unexpected-end-tag warning[18,19]:unexpected-character-implies-table-voodoo warning[19,22]:unexpected-start-tag-implies-table-voodoo warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<dt><table> </nav>x<p>
```

## prints {"mode":"beautify"}: code

```
<dt><table> </nav>x<p>
```
