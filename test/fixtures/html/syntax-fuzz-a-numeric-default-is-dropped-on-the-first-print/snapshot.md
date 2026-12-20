## tokenizes: tokens

```
text[0,1] open[1,8|2,7] warning[13,14]:unexpected-solidus-in-tag attr[13,17|19,21|18,19|21,22]' open[8,23|9,12] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value=">"
      childNodes[1]: Element[1,23] name="table" name[2,7] content[8,23] startTag[1,8]
        childNodes: Element[8,23] name="colgroup" name[9,12] content[23,23]
          childNodes: Element[8,23] name="col" selfClosing name[9,12] content[23,23] startTag[8,23]
            attributes: Attribute[13,22] name="span" value="01" name[13,17] value[19,21]
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[13,14]:unexpected-solidus-in-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
><table><col/span='01'></table>
```

## prints {"mode":"minify"}: code

```
><table><col/span=1></table>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
><table><col></table>
```

## prints {"mode":"copy"}: code

```
><table><col/span='01'>
```
