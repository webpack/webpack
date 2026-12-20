## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,17] close[17,27|19,26] close[27,35|29,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="table" name[1,6] content[7,27] startTag[0,7] endTag[27,35]
        childNodes: Element[7,27] name="caption" name[8,15] content[16,17] startTag[7,16] endTag[17,27]
          childNodes: Text[16,17] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><caption>a</caption></table>
```

## prints {"mode":"minify"}: code

```
<table><caption>a</table>
```
