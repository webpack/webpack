## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] text[10,11] open[11,14|12,13] text[14,15] close[15,19|17,18] text[19,20] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,10] name="a" name[8,9] content[10,10] startTag[7,10]
        childNodes: Text[10,11] value="1"
      childNodes[1]: Element[11,24] name="p" name[12,13] content[14,20] startTag[11,14] endTag[20,24]
        childNodes[0]: Element[0,19] name="a"
          childNodes: Text[14,15] value="2"
        childNodes[1]: Text[19,20] value="3"
      childNodes[2]: Element[0,24] name="table" name[1,6] content[7,24] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,11]:unexpected-character-implies-table-voodoo warning[11,14]:unexpected-start-tag-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,19]:unexpected-end-tag-implies-table-voodoo warning[15,19]:adoption-agency-1.3 warning[19,20]:unexpected-character-implies-table-voodoo warning[20,24]:unexpected-end-tag-implies-table-voodoo warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<a>1</a><p><a>2</a>3</p><table></table>
```

## prints {"mode":"beautify"}: code

```
<a>1</a><p><a>2</a>3</p><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,10] name="a" name[8,9] content[10,10] startTag[7,10]
        childNodes: Text[10,11] value="1"
      childNodes[1]: Element[11,24] name="p" name[12,13] content[14,20] startTag[11,14] endTag[20,24]
        childNodes[0]: Element[0,19] name="a"
          childNodes: Text[14,15] value="2"
        childNodes[1]: Text[19,20] value="3"
      childNodes[2]: Element[0,24] name="table" name[1,6] content[7,24] startTag[0,7]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,11]:unexpected-character-implies-table-voodoo warning[11,14]:unexpected-start-tag-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,19]:unexpected-end-tag-implies-table-voodoo warning[15,19]:adoption-agency-1.3 warning[19,20]:unexpected-character-implies-table-voodoo warning[20,24]:unexpected-end-tag-implies-table-voodoo warning[24,24]:expected-closing-tag-but-got-eof
```
