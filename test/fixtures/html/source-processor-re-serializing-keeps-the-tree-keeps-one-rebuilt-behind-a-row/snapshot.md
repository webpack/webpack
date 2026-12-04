## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,21|16,20] open[21,29|22,28] open[29,36|30,35] open[36,44|37,43] end=44
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="button" name[1,7] content[8,44] startTag[0,8]
        childNodes[0]: Element[15,29] name="nobr" name[16,20] content[21,29] startTag[15,21]
          childNodes: Element[21,29] name="button" name[22,28] content[29,29] startTag[21,29]
        childNodes[1]: Element[0,0] name="nobr"
          childNodes: Element[36,44] name="option" name[37,43] content[44,44] startTag[36,44]
        childNodes[2]: Element[8,44] name="table" name[9,14] content[15,44] startTag[8,15]
          childNodes: Element[29,44] name="tbody" name[30,35] content[36,44] startTag[29,36]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,21]:unexpected-start-tag-implies-table-voodoo warning[21,29]:unexpected-start-tag-implies-table-voodoo warning[36,44]:unexpected-start-tag-implies-table-voodoo warning[44,44]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<button><table><nobr><button><tbody><option>
```

## prints {"mode":"beautify"}: code

```
<button><table><nobr><button><tbody><option>
```
