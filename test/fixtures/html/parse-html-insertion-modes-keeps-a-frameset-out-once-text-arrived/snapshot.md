## tokenizes: tokens

```
open[0,6|1,5] warning[7,8]:unexpected-null-character text[6,9] open[9,19|10,18] close[19,30|21,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,30] name="html" name[1,5] content[6,30] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[6,9] value="aa"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-null-character warning[7,8]:invalid-codepoint warning[9,19]:unexpected-start-tag warning[19,30]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<html>aa</html>
```

## prints {"mode":"minify"}: code

```
aa
```

## prints {"mode":"copy"}: code

```
"<html>a\u0000a<frameset></frameset>"
```
