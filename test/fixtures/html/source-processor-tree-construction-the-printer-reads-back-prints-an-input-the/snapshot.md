## tokenizes: tokens

```
open[0,7|1,6] attr[14,18|19,20] attr[21,25|26,30] open[7,31|8,13] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,31] name="input" selfClosing name[8,13] content[31,31] startTag[7,31]
        attributes[0]: Attribute[14,20] name="name" value="x" name[14,18] value[19,20]
        attributes[1]: Attribute[21,30] name="type" value="text" name[21,25] value[26,30]
      childNodes[1]: Element[0,31] name="table" name[1,6] content[7,31] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,31]:unexpected-start-tag-implies-table-voodoo warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<input name=x type=text><table></table>
```

## prints {"mode":"beautify"}: code

```
<input name=x type=text><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,31] name="input" selfClosing name[8,13] content[31,31] startTag[7,31]
        attributes[0]: Attribute[14,20] name="name" value="x" name[14,18] value[19,20]
        attributes[1]: Attribute[21,30] name="type" value="text" name[21,25] value[26,30]
      childNodes[1]: Element[0,31] name="table" name[1,6] content[7,31] startTag[0,7]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,31]:unexpected-start-tag-implies-table-voodoo warning[31,31]:expected-closing-tag-but-got-eof
```
