## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] text[13,14] close[14,19|16,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="dl" name[1,3] content[4,14] startTag[0,4] endTag[14,19]
        childNodes[0]: Element[4,9] name="dd" name[5,7] content[8,9] startTag[4,8]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[9,14] name="dt" name[10,12] content[13,14] startTag[9,13]
          childNodes: Text[13,14] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<dl><dd>a</dd><dt>b</dt></dl>
```

## prints {"mode":"minify"}: code

```
<dl><dd>a<dt>b</dt></dl>
```

## prints {"mode":"copy"}: code

```
<dl><dd>a<dt>b</dl>
```
