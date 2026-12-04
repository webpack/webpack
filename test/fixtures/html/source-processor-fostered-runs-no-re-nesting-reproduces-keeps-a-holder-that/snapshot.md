## tokenizes: tokens

```
open[0,9|1,8] open[9,16|10,15] open[16,24|17,23] open[24,32|25,31] open[32,39|33,38] attr[46,54|55,63] open[39,64|40,45] comment[64,72|68,69|64,68]<!-- open[72,79|73,78] attr[82,84|85,86] open[79,87|80,81] open[87,91|88,90] open[91,96|92,95] end=96
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,96] name="listing" name[1,8] content[9,96] startTag[0,9]
        childNodes[0]: Element[16,32] name="object" name[17,23] content[24,32] startTag[16,24]
          childNodes: Element[24,32] name="object" name[25,31] content[32,32] startTag[24,32]
        childNodes[1]: Element[39,64] name="input" selfClosing name[40,45] content[64,64] startTag[39,64]
          attributes: Attribute[46,63] name="disabled" value="disabled" name[46,54] value[55,63]
        childNodes[2]: Element[9,72] name="table" name[10,15] content[16,72] startTag[9,16]
          childNodes: Element[32,72] name="tbody" name[33,38] content[39,72] startTag[32,39]
            childNodes: Comment[64,72] value="c"
        childNodes[3]: Element[79,96] name="b" name[80,81] content[87,96] startTag[79,87]
          attributes: Attribute[82,86] name="id" value="1" name[82,84] value[85,86]
          childNodes: Element[87,96] name="h1" name[88,90] content[91,96] startTag[87,91]
            childNodes: Element[91,96] name="svg" svg name[92,95] content[96,96] startTag[91,96]
        childNodes[4]: Element[72,96] name="table" name[73,78] content[79,96] startTag[72,79]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[16,24]:unexpected-start-tag-implies-table-voodoo warning[24,32]:unexpected-start-tag-implies-table-voodoo warning[39,64]:unexpected-start-tag-implies-table-voodoo warning[72,79]:unexpected-start-tag-implies-end-tag warning[79,87]:unexpected-start-tag-implies-table-voodoo warning[87,91]:unexpected-start-tag-implies-table-voodoo warning[91,96]:unexpected-start-tag-implies-table-voodoo warning[96,96]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<listing><table><object><object><tbody><input disabled=disabled><!--c--><table><b id=1><h1><svg>
```

## prints {"mode":"beautify","transforms":{"collapseBooleanAttributes":false}}: code

```
<listing><table><object><object><tbody><input disabled=disabled><!--c--><table><b id=1><h1><svg>
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":false}}: code

```
<listing><table><object><object><tbody><input disabled=disabled><!--c--><table><b id=1><h1><svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,96] name="listing" name[1,8] content[9,96] startTag[0,9]
        childNodes[0]: Element[16,32] name="object" name[17,23] content[24,32] startTag[16,24]
          childNodes: Element[24,32] name="object" name[25,31] content[32,32] startTag[24,32]
        childNodes[1]: Element[39,64] name="input" selfClosing name[40,45] content[64,64] startTag[39,64]
          attributes: Attribute[46,63] name="disabled" value="disabled" name[46,54] value[55,63]
        childNodes[2]: Element[9,72] name="table" name[10,15] content[16,72] startTag[9,16]
          childNodes: Element[32,72] name="tbody" name[33,38] content[39,72] startTag[32,39]
            childNodes: Comment[64,72] value="c"
        childNodes[3]: Element[79,96] name="b" name[80,81] content[87,96] startTag[79,87]
          attributes: Attribute[82,86] name="id" value="1" name[82,84] value[85,86]
          childNodes: Element[87,96] name="h1" name[88,90] content[91,96] startTag[87,91]
            childNodes: Element[91,96] name="svg" svg name[92,95] content[96,96] startTag[91,96]
        childNodes[4]: Element[72,96] name="table" name[73,78] content[79,96] startTag[72,79]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[16,24]:unexpected-start-tag-implies-table-voodoo warning[24,32]:unexpected-start-tag-implies-table-voodoo warning[39,64]:unexpected-start-tag-implies-table-voodoo warning[72,79]:unexpected-start-tag-implies-end-tag warning[79,87]:unexpected-start-tag-implies-table-voodoo warning[87,91]:unexpected-start-tag-implies-table-voodoo warning[91,96]:unexpected-start-tag-implies-table-voodoo warning[96,96]:expected-closing-tag-but-got-eof
```
