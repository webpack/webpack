## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,29|23,28] open[29,33|30,32] open[33,44|34,43] text[44,56] end=56
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[33,56] name="plaintext" name[34,43] content[44,44] startTag[33,44] endTag[44,56]
        childNodes: Text[44,56] value="</plaintext>"
      childNodes[1]: Element[15,56] name="table" name[16,21] content[22,56] startTag[15,22]
        childNodes: Element[22,56] name="tbody" name[23,28] content[29,56] startTag[22,29]
          childNodes: Element[29,56] name="tr" name[30,32] content[33,56] startTag[29,33]
```

## parses: errors

```
warning[33,44]:unexpected-start-tag-implies-table-voodoo warning[44,45]:unexpected-character-implies-table-voodoo warning[45,46]:unexpected-character-implies-table-voodoo warning[46,47]:unexpected-character-implies-table-voodoo warning[47,48]:unexpected-character-implies-table-voodoo warning[48,49]:unexpected-character-implies-table-voodoo warning[49,50]:unexpected-character-implies-table-voodoo warning[50,51]:unexpected-character-implies-table-voodoo warning[51,52]:unexpected-character-implies-table-voodoo warning[52,53]:unexpected-character-implies-table-voodoo warning[53,54]:unexpected-character-implies-table-voodoo warning[54,55]:unexpected-character-implies-table-voodoo warning[55,56]:unexpected-character-implies-table-voodoo warning[56,56]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><tbody><tr><plaintext></plaintext>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[33,56] name="plaintext" name[34,43] content[44,44] startTag[33,44] endTag[44,56]
        childNodes: Text[44,56] value="</plaintext>"
      childNodes[1]: Element[15,56] name="table" name[16,21] content[22,56] startTag[15,22]
        childNodes: Element[22,56] name="tbody" name[23,28] content[29,56] startTag[22,29]
          childNodes: Element[29,56] name="tr" name[30,32] content[33,56] startTag[29,33]
```

## parses {"options":{"scripting":true}}: errors

```
warning[33,44]:unexpected-start-tag-implies-table-voodoo warning[44,45]:unexpected-character-implies-table-voodoo warning[45,46]:unexpected-character-implies-table-voodoo warning[46,47]:unexpected-character-implies-table-voodoo warning[47,48]:unexpected-character-implies-table-voodoo warning[48,49]:unexpected-character-implies-table-voodoo warning[49,50]:unexpected-character-implies-table-voodoo warning[50,51]:unexpected-character-implies-table-voodoo warning[51,52]:unexpected-character-implies-table-voodoo warning[52,53]:unexpected-character-implies-table-voodoo warning[53,54]:unexpected-character-implies-table-voodoo warning[54,55]:unexpected-character-implies-table-voodoo warning[55,56]:unexpected-character-implies-table-voodoo warning[56,56]:expected-closing-tag-but-got-eof
```
