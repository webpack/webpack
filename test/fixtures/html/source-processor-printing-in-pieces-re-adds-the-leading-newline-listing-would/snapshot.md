## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,13] text[14,20] close[20,30|22,29] close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="div" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes: Element[5,30] name="listing" name[6,13] content[14,20] startTag[5,14] endTag[20,30]
          childNodes: Text[14,20] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><listing>

keep</listing></div>
```
