## tokenizes: tokens

```
attr[5,6|8,8|7,8|8,9]" warning[10,11]:unexpected-equals-sign-before-attribute-name attr[10,12|-1,-1] open[0,13|1,4] close[13,19|15,18] open[19,26|20,25] open[26,37|27,36] text[37,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,19] name="div" name[1,4] content[13,13] startTag[0,13] endTag[13,19]
        attributes[0]: Attribute[5,9] name="a" name[5,6] value[8,8]
        attributes[1]: Attribute[10,12] name="=b" name[10,12]
      childNodes[1]: Element[26,39] name="plaintext" name[27,36] content[37,39] startTag[26,37]
        childNodes: Text[37,39] value="x\n"
      childNodes[2]: Element[19,39] name="table" name[20,25] content[26,39] startTag[19,26]
```

## parses: errors

```
warning[10,11]:unexpected-equals-sign-before-attribute-name warning[0,13]:expected-doctype-but-got-start-tag warning[26,37]:unexpected-start-tag-implies-table-voodoo warning[37,38]:unexpected-character-implies-table-voodoo warning[38,39]:unexpected-character-implies-table-voodoo warning[39,39]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a="" =b></div><table><plaintext>x

```
