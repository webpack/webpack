## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,22|14,21] close[22,30|24,29] open[30,36|31,35] end=36
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,36] name="nobr" name[1,5] content[6,36] startTag[0,6]
        childNodes[0]: Element[13,22] name="marquee" name[14,21] content[22,22] startTag[13,22]
        childNodes[1]: Element[6,30] name="table" name[7,12] content[13,22] startTag[6,13] endTag[22,30]
      childNodes[1]: Element[30,36] name="nobr" name[31,35] content[36,36] startTag[30,36]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,22]:unexpected-start-tag-implies-table-voodoo warning[30,36]:unexpected-start-tag-implies-end-tag warning[36,36]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<nobr><marquee></marquee><table></table></nobr><nobr></nobr>
```

## prints {"mode":"beautify"}: code

```
<nobr><marquee></marquee><table></table></nobr><nobr></nobr>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,36] name="nobr" name[1,5] content[6,36] startTag[0,6]
        childNodes[0]: Element[13,22] name="marquee" name[14,21] content[22,22] startTag[13,22]
        childNodes[1]: Element[6,30] name="table" name[7,12] content[13,22] startTag[6,13] endTag[22,30]
      childNodes[1]: Element[30,36] name="nobr" name[31,35] content[36,36] startTag[30,36]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,22]:unexpected-start-tag-implies-table-voodoo warning[30,36]:unexpected-start-tag-implies-end-tag warning[36,36]:expected-closing-tag-but-got-eof
```
