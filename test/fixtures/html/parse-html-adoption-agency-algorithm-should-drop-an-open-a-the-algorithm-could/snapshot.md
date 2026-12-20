## tokenizes: tokens

```
attr[3,7|8,9] open[0,10|1,2] open[10,17|11,16] attr[20,24|25,26] open[17,27|18,19] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="a" name[1,2] content[10,10] startTag[0,10]
        attributes: Attribute[3,9] name="href" value="1" name[3,7] value[8,9]
        childNodes[0]: Element[17,27] name="a" name[18,19] content[27,27] startTag[17,27]
          attributes: Attribute[20,26] name="href" value="2" name[20,24] value[25,26]
        childNodes[1]: Element[10,27] name="table" name[11,16] content[17,27] startTag[10,17]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,27]:unexpected-start-tag-implies-table-voodoo warning[17,27]:unexpected-start-tag-implies-end-tag warning[17,27]:adoption-agency-4.4 warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="1"><table><a href="2"></a></table></a>
```

## prints {"mode":"copy"}: code

```
<a href=1><table><a href=2>
```

## prints {"mode":"minify"}: code

```
<a href=1><table><a href=2></a></table></a>
```
