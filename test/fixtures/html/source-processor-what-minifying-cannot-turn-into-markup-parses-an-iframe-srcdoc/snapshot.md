## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] close[10,18|12,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="p" name[1,2] content[3,18] startTag[0,3]
        childNodes: Element[3,18] name="table" name[4,9] content[10,10] startTag[3,10] endTag[10,18]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><table></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table></table>
```

## parses {"options":{"srcdoc":true}}: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="p" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[3,18] name="table" name[4,9] content[10,10] startTag[3,10] endTag[10,18]
```

## prints {"mode":"copy"}: code

```
<p><table></table>
```
