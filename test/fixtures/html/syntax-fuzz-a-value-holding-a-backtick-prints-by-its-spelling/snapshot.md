## tokenizes: tokens

```
open[0,7|1,6] warning[16,17]:unexpected-character-in-unquoted-attribute-value attr[14,15|16,17] open[7,18|8,13] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,18] name="aaaaa" name[8,13] content[18,18] startTag[7,18]
        attributes: Attribute[14,17] name="a" value="`" name[14,15] value[16,17]
      childNodes[1]: Element[0,18] name="table" name[1,6] content[7,18] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,17]:unexpected-character-in-unquoted-attribute-value warning[7,18]:unexpected-start-tag-implies-table-voodoo warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<aaaaa a=`></aaaaa><table></table>
```

## prints {"mode":"copy"}: code

```
<table><aaaaa a=`>
```
