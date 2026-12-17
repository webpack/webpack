## tokenizes: tokens

```
open[0,4|1,3] open[4,7|5,6] attr[13,17|18,20] open[7,21|8,12] close[21,26|23,25] open[26,31|27,30] open[31,35|32,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[4,31] name="p" name[5,6] content[7,31] startTag[4,7]
        childNodes: Element[26,31] name="svg" svg name[27,30] content[31,31] startTag[26,31]
      childNodes[1]: Element[31,35] name="dt" name[32,34] content[35,35] startTag[31,35]
    attributes: Attribute[13,20] name="lang" value="en" name[13,17] value[18,20]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[7,21]:non-html-root warning[21,26]:unexpected-end-tag warning[31,35]:unexpected-html-element-in-foreign-content
```

## prints {"mode":"beautify"}: code

```
<html lang="en"><p><svg></svg></p><dt></dt></html>
```

## prints {"mode":"minify"}: code

```
<html lang=en><p><svg></svg></p><dt></dt></html>
```

## prints {"mode":"beautify","fragmentContext":"svg path"}: code

```
<th><p><html lang="en"></tt><svg><dt>
```

## prints {"mode":"minify","fragmentContext":"svg path"}: code

```
<th><p><html lang=en></tt><svg><dt>
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,4] name="th" svg name[1,3] content[4,4] startTag[0,4]
    childNodes[1]: Element[4,31] name="p" name[5,6] content[7,31] startTag[4,7]
      childNodes: Element[26,31] name="svg" svg name[27,30] content[31,31] startTag[26,31]
    childNodes[2]: Element[31,35] name="dt" name[32,34] content[35,35] startTag[31,35]
    attributes: Attribute[13,20] name="lang" value="en" name[13,17] value[18,20]
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: errors

```
warning[4,7]:unexpected-html-element-in-foreign-content warning[7,21]:non-html-root warning[21,26]:unexpected-end-tag warning[31,35]:unexpected-html-element-in-foreign-content
```

## prints {"mode":"copy"}: code

```
<th><p><html lang=en></tt><svg><dt>
```
