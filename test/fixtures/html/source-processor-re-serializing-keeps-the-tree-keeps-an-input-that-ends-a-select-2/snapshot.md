## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,22|16,21] close[22,30|24,29] close[30,39|32,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="select" name[1,7] content[8,30] startTag[0,8] endTag[30,39]
        childNodes[0]: Element[15,22] name="input" selfClosing name[16,21] content[22,22] startTag[15,22]
        childNodes[1]: Element[8,30] name="table" name[9,14] content[15,22] startTag[8,15] endTag[22,30]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,22]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<select><table><input /></table></select>
```

## prints {"mode":"minify"}: code

```
<select><table><input></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><input></table></select>
```
