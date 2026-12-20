## tokenizes: tokens

```
open[0,6|1,4|4,5]/ close[6,12|8,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="div" name[1,4] content[6,6] startTag[0,6] endTag[6,12]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[0,6]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<div /></div>
```

## prints {"mode":"minify"}: code

```
<div></div>
```

## prints {"mode":"copy"}: code

```
<div/></div>
```
