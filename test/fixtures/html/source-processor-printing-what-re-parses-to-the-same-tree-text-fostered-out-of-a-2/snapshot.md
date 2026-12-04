## tokenizes: tokens

```
text[0,5] open[5,12|6,11] warning[22,23]:invalid-first-character-of-tag-name text[12,22] close[22,33|24,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,5] value="&<b><"
      childNodes[1]: Element[5,33] name="table" name[6,11] content[12,33] startTag[5,12]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-chars warning[22,23]:invalid-first-character-of-tag-name warning[12,22]:unexpected-character-implies-table-voodoo warning[12,22]:unexpected-character-implies-table-voodoo warning[12,22]:unexpected-character-implies-table-voodoo warning[12,22]:unexpected-character-implies-table-voodoo warning[22,33]:unexpected-end-tag-implies-table-voodoo warning[22,33]:unexpected-end-tag warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
&&lt;b><<table></table>
```

## prints {"mode":"beautify"}: code

```
&amp;&lt;b&gt;&lt;<table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,5] value="&<b><"
      childNodes[1]: Element[5,33] name="table" name[6,11] content[12,33] startTag[5,12]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-chars warning[22,23]:invalid-first-character-of-tag-name warning[12,22]:unexpected-character-implies-table-voodoo warning[12,22]:unexpected-character-implies-table-voodoo warning[12,22]:unexpected-character-implies-table-voodoo warning[12,22]:unexpected-character-implies-table-voodoo warning[22,33]:unexpected-end-tag-implies-table-voodoo warning[22,33]:unexpected-end-tag warning[33,33]:expected-closing-tag-but-got-eof
```
