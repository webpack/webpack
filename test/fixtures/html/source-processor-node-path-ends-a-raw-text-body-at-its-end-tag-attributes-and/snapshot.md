## tokenizes: tokens

```
open[0,7|1,6] text[7,10] attr[18,19|-1,-1] warning[10,20]:end-tag-with-attributes close[10,20|12,17] open[20,27|21,26] close[27,35|29,34] open[35,42|36,41] text[42,45] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="style" name[1,6] content[7,20] startTag[0,7]
        childNodes: Text[7,10] value="a{}"
      childNodes[1]: Element[20,35] name="style" name[21,26] content[27,27] startTag[20,27] endTag[27,35]
      childNodes[2]: Element[35,45] name="style" name[36,41] content[42,45] startTag[35,42]
        childNodes: Text[42,45] value="b{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[10,20]:end-tag-with-attributes warning[45,45]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<style>a{}</style><style></style><style>b{}</style>
```

## prints {"mode":"copy"}: code

```
<style>a{}</style x><style></style><style>b{}
```
