## tokenizes: tokens

```
open[0,7|1,6] warning[7,8]:unexpected-null-character text[7,8] close[8,16|10,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="table" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-null-character warning[7,8]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
<table></table>
```

## prints {"mode":"copy"}: code

```
"<table>\u0000</table>"
```
