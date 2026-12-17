## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] attr[22,26|27,31] open[15,32|16,21] close[32,40|34,39] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="select" name[1,7] content[8,40] startTag[0,8] endTag[40,49]
        childNodes[0]: Element[15,32] name="input" selfClosing name[16,21] content[32,32] startTag[15,32]
          attributes: Attribute[22,31] name="type" value="text" name[22,26] value[27,31]
        childNodes[1]: Element[8,40] name="table" name[9,14] content[15,32] startTag[8,15] endTag[32,40]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,32]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<select><table><input type="text" /></table></select>
```

## prints {"mode":"minify"}: code

```
<select><table><input type=text></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><input type=text></table></select>
```
