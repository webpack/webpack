## tokenizes: tokens

```
open[0,6|1,4|4,5]/ text[6,7] close[7,13|9,12] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="div" name[1,4] content[6,7] startTag[0,6] endTag[7,13]
        childNodes: Text[6,7] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[0,6]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<div />x</div>
```

## prints {"mode":"minify"}: code

```
<div>x</div>
```

## prints {"mode":"copy"}: code

```
<div/>x</div>
```
