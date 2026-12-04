## tokenizes: tokens

```
attr[6,7|8,9] open[0,10|1,5] open[10,20|11,19] open[20,25|21,24] attr[31,32|33,34] open[25,35|26,30] open[35,41|36,40] close[41,52|43,51] end=52
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,52] name="html" name[1,5] content[10,52] startTag[0,10]
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[10,52] name="template" name[11,19] content[20,41] startTag[10,20] endTag[41,52]
        content: DocumentFragment[0,0]
          childNodes: Element[20,41] name="div" name[21,24] content[25,41] startTag[20,25]
            childNodes: Element[35,41] name="span" name[36,40] content[41,41] startTag[35,41]
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[25,35]:non-html-root warning[41,52]:end-tag-too-early
```

## prints {"mode":"minify"}: code

```
<html a=b><template><div><span></span></div></template></html>
```

## prints {"mode":"beautify"}: code

```
<html a=b><template><div><span></span></div></template></html>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,52] name="html" name[1,5] content[10,52] startTag[0,10]
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[10,52] name="template" name[11,19] content[20,41] startTag[10,20] endTag[41,52]
        content: DocumentFragment[0,0]
          childNodes: Element[20,41] name="div" name[21,24] content[25,41] startTag[20,25]
            childNodes: Element[35,41] name="span" name[36,40] content[41,41] startTag[35,41]
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,9] name="a" value="b" name[6,7] value[8,9]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[25,35]:non-html-root warning[41,52]:end-tag-too-early
```
