## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,20|16,19] open[20,27|21,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="select" name[1,7] content[8,27] startTag[0,8]
        childNodes[0]: Element[15,27] name="div" name[16,19] content[20,27] startTag[15,20]
          childNodes: Element[20,27] name="input" selfClosing name[21,26] content[27,27] startTag[20,27]
        childNodes[1]: Element[8,27] name="table" name[9,14] content[15,27] startTag[8,15]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[20,27]:unexpected-start-tag-implies-table-voodoo warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><table><div><input /></div></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><div><input>
```

## prints {"mode":"minify"}: code

```
<select><table><div><input></div></table></select>
```
