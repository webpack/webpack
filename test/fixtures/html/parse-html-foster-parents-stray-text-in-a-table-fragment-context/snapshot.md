## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] close[14,19|16,18] text[19,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[8,20] value="ax"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[4,8]:unexpected-start-tag-ignored warning[9,14]:unexpected-end-tag warning[14,19]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
ax
```

## parses {"options":{"fragmentContext":"table"}}: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,20] name="tbody" name[1,3] content[4,20]
      childNodes: Element[0,14] name="tr" name[1,3] content[4,14] startTag[0,4]
        childNodes: Element[4,14] name="td" name[5,7] content[8,9] startTag[4,8] endTag[9,14]
          childNodes: Text[8,9] value="a"
    childNodes[1]: Text[19,20] value="x"
```

## parses {"options":{"fragmentContext":"table"}}: errors

```
warning[19,20]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"copy"}: code

```
<tr><td>a</td></tr>x
```
