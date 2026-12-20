## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] open[10,17|11,16] text[17,18] open[18,26|19,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,10] name="b" name[8,9] content[10,10] startTag[7,10]
      childNodes[1]: Element[0,10] name="table" name[1,6] content[7,10] startTag[0,7]
      childNodes[2]: Element[0,0] name="b"
        childNodes[0]: Text[17,18] value="a"
        childNodes[1]: Element[18,26] name="script" name[19,25] content[26,26] startTag[18,26]
      childNodes[3]: Element[10,26] name="table" name[11,16] content[17,26] startTag[10,17]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,17]:unexpected-start-tag-implies-end-tag warning[17,18]:unexpected-character-implies-table-voodoo warning[26,26]:expected-named-closing-tag-but-got-eof warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b></b><table></table><b>a<script></script></b><table></table>
```

## prints {"mode":"copy"}: code

```
<table><b><table>a<script>
```
