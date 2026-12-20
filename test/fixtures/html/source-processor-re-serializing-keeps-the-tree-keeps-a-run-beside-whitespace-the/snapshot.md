## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] text[10,11] open[11,15|12,14] text[15,17] open[17,21|18,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="p" name[1,2] content[3,21] startTag[0,3]
        childNodes[0]: Element[11,15] name="br" selfClosing name[12,14] content[15,15] startTag[11,15]
        childNodes[1]: Text[15,17] value="0 "
        childNodes[2]: Element[17,21] name="li" name[18,20] content[21,21] startTag[17,21]
        childNodes[3]: Element[3,21] name="table" name[4,9] content[10,21] startTag[3,10]
          childNodes: Text[10,11] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[11,15]:unexpected-start-tag-implies-table-voodoo warning[15,16]:unexpected-character-implies-table-voodoo warning[16,17]:unexpected-character-implies-table-voodoo warning[17,21]:unexpected-start-tag-implies-table-voodoo warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table>
<br />0 <li>
```

## prints {"mode":"minify"}: code

```
<p><table>
<br>0 <li>
```

## prints {"mode":"copy"}: code

```
<p><table>
<br>0 <li>
```
