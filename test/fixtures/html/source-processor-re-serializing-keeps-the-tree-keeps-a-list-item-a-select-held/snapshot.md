## tokenizes: tokens

```
open[0,4|1,3] open[4,7|5,6] open[7,15|8,14] open[15,19|16,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="dt" name[1,3] content[4,19] startTag[0,4]
        childNodes: Element[4,19] name="p" name[5,6] content[7,19] startTag[4,7]
          childNodes: Element[7,19] name="select" name[8,14] content[15,19] startTag[7,15]
            childNodes: Element[15,19] name="dd" name[16,18] content[19,19] startTag[15,19]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dt><p><select><dd></dd></select></p></dt>
```

## prints {"mode":"minify"}: code

```
<dt><p><select><dd></select></dt>
```

## prints {"mode":"copy"}: code

```
<dt><p><select><dd>
```
