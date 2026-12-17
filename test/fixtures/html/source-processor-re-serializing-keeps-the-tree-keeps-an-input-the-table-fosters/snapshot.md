## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] attr[22,26|27,31] open[15,32|16,21] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="select" name[1,7] content[8,32] startTag[0,8]
        childNodes[0]: Element[15,32] name="input" selfClosing name[16,21] content[32,32] startTag[15,32]
          attributes: Attribute[22,31] name="type" value="text" name[22,26] value[27,31]
        childNodes[1]: Element[8,32] name="table" name[9,14] content[15,32] startTag[8,15]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,32]:unexpected-start-tag-implies-table-voodoo warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><table><input type="text" /></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><input type=text>
```

## prints {"mode":"minify"}: code

```
<select><table><input type=text></table></select>
```
