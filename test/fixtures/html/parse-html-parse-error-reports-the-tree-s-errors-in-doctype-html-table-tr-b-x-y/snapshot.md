## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,26|23,25] open[26,29|27,28] text[29,32] close[32,36|34,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[26,36] name="b" name[27,28] content[29,32] startTag[26,29] endTag[32,36]
        childNodes: Text[29,32] value="x y"
      childNodes[1]: Element[15,36] name="table" name[16,21] content[22,36] startTag[15,22]
        childNodes: Element[22,36] name="tbody" name[23,25] content[26,36]
          childNodes: Element[22,36] name="tr" name[23,25] content[26,36] startTag[22,26]
```

## parses: errors

```
warning[26,29]:unexpected-start-tag-implies-table-voodoo warning[29,30]:unexpected-character-implies-table-voodoo warning[30,31]:unexpected-character-implies-table-voodoo warning[31,32]:unexpected-character-implies-table-voodoo warning[32,36]:unexpected-end-tag-implies-table-voodoo warning[36,36]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><b>x y</b><table><tr></tr></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b>x y</b><table><tr></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><tr><b>x y</b>
```
