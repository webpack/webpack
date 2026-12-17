## tokenizes: tokens

```
open[0,8|1,7] open[8,14|9,13] open[14,21|15,20] open[21,28|22,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="select" name[1,7] content[8,28] startTag[0,8]
        childNodes: Element[8,28] name="span" name[9,13] content[14,28] startTag[8,14]
          childNodes[0]: Element[21,28] name="input" selfClosing name[22,27] content[28,28] startTag[21,28]
          childNodes[1]: Element[14,28] name="table" name[15,20] content[21,28] startTag[14,21]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[21,28]:unexpected-start-tag-implies-table-voodoo warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><span><table><input /></table></span></select>
```

## prints {"mode":"copy"}: code

```
<select><span><table><input>
```

## prints {"mode":"minify"}: code

```
<select><span><table><input></table></span></select>
```
