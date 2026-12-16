## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] attr[22,26|27,33] open[15,34|16,21] close[34,42|36,41] close[42,51|44,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="select" name[1,7] content[8,42] startTag[0,8] endTag[42,51]
        childNodes: Element[8,42] name="table" name[9,14] content[15,34] startTag[8,15] endTag[34,42]
          childNodes: Element[15,34] name="input" selfClosing name[16,21] content[34,34] startTag[15,34]
            attributes: Attribute[22,33] name="type" value="hidden" name[22,26] value[27,33]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,34]:unexpected-hidden-input-in-table
```

## prints {"mode":"beautify"}: code

```
<select><table><input type="hidden" /></table></select>
```

## prints {"mode":"minify"}: code

```
<select><table><input type=hidden></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><input type=hidden></table></select>
```
