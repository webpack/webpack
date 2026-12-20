## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] doctype[10,25|20,24|-1,-1|-1,-1] text[25,30] close[30,36|32,35] close[36,42|38,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="div" name[1,4] content[5,36] startTag[0,5] endTag[36,42]
        childNodes: Element[5,36] name="pre" name[6,9] content[10,30] startTag[5,10] endTag[30,36]
          childNodes: Text[25,30] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[10,25]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<div><pre>

keep</pre></div>
```

## prints {"mode":"copy"}: code

```
<div><pre><!DOCTYPE html>
keep</pre></div>
```
