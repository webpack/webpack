## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,8|5,7] text[8,9] close[9,13|11,12] text[13,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="b" name[1,2] content[3,9] startTag[0,3] endTag[9,13]
        childNodes: Text[3,9] value="xy"
      childNodes[1]: Text[13,14] value="z"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,8]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<b>xy</b>z
```

## parses {"options":{"fragmentContext":"tr"}}: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,13] name="b" name[1,2] content[3,9] startTag[0,3] endTag[9,13]
      childNodes: Text[3,9] value="xy"
    childNodes[1]: Text[13,14] value="z"
```

## parses {"options":{"fragmentContext":"tr"}}: errors

```
warning[0,3]:unexpected-start-tag-implies-table-voodoo warning[3,4]:unexpected-character-implies-table-voodoo warning[4,8]:unexpected-start-tag warning[8,9]:unexpected-character-implies-table-voodoo warning[9,13]:unexpected-end-tag-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"copy"}: code

```
<b>x<tr>y</b>z
```
