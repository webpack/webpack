## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,17] close[17,27|19,26] text[27,28] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="table" name[1,6] content[7,28] startTag[0,7]
        childNodes[0]: Element[7,27] name="caption" name[8,15] content[16,17] startTag[7,16] endTag[17,27]
          childNodes: Text[16,17] value="x"
        childNodes[1]: Text[27,28] value=" "
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><caption>x</caption> </table>
```

## prints {"mode":"copy"}: code

```
<table><caption>x</caption> 
```
