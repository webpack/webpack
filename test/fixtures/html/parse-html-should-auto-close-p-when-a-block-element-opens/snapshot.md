## tokenizes: tokens

```
open[0,3|1,2] text[3,6] open[6,11|7,10] text[11,14] close[14,20|16,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,6] name="p" name[1,2] content[3,6] startTag[0,3]
        childNodes: Text[3,6] value="one"
      childNodes[1]: Element[6,20] name="div" name[7,10] content[11,14] startTag[6,11] endTag[14,20]
        childNodes: Text[11,14] value="two"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>one</p><div>two</div>
```

## prints {"mode":"minify"}: code

```
<p>one<div>two</div>
```

## prints {"mode":"copy"}: code

```
<p>one<div>two</div>
```
