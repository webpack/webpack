## tokenizes: tokens

```
open[0,8|1,7] open[8,14|9,13] open[14,21|15,20] open[21,28|22,27] close[28,36|30,35] close[36,43|38,42] close[43,52|45,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="select" name[1,7] content[8,43] startTag[0,8] endTag[43,52]
        childNodes: Element[8,43] name="span" name[9,13] content[14,36] startTag[8,14] endTag[36,43]
          childNodes[0]: Element[21,28] name="input" selfClosing name[22,27] content[28,28] startTag[21,28]
          childNodes[1]: Element[14,36] name="table" name[15,20] content[21,28] startTag[14,21] endTag[28,36]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[21,28]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<select><span><table><input /></table></span></select>
```

## prints {"mode":"minify"}: code

```
<select><span><table><input></table></span></select>
```

## prints {"mode":"copy"}: code

```
<select><span><table><input></table></span></select>
```
