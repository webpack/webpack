## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,22|16,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="select" name[1,7] content[8,22] startTag[0,8]
        childNodes[0]: Element[15,22] name="input" selfClosing name[16,21] content[22,22] startTag[15,22]
        childNodes[1]: Element[8,22] name="table" name[9,14] content[15,22] startTag[8,15]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,22]:unexpected-start-tag-implies-table-voodoo warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><table><input /></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><input>
```

## prints {"mode":"minify"}: code

```
<select><table><input></table></select>
```
