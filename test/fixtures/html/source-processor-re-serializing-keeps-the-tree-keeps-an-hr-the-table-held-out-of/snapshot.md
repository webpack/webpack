## tokenizes: tokens

```
open[0,8|1,7] open[8,12|9,11] open[12,19|13,18] open[19,23|20,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="select" name[1,7] content[8,23] startTag[0,8]
        childNodes: Element[8,23] name="dt" name[9,11] content[12,23] startTag[8,12]
          childNodes[0]: Element[19,23] name="hr" selfClosing name[20,22] content[23,23] startTag[19,23]
          childNodes[1]: Element[12,23] name="table" name[13,18] content[19,23] startTag[12,19]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[19,23]:unexpected-start-tag-implies-table-voodoo warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><dt><table><hr /></table></dt></select>
```

## prints {"mode":"copy"}: code

```
<select><dt><table><hr>
```

## prints {"mode":"minify"}: code

```
<select><dt><table><hr></table></dt></select>
```
