## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,12|8,11] end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="div" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value=" "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div> </div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<div> </div>
```
