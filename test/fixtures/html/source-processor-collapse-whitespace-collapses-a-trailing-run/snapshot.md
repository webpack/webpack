## tokenizes: tokens

```
open[0,3|1,2] text[3,9] close[9,13|11,12] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="p" name[1,2] content[3,9] startTag[0,3] endTag[9,13]
        childNodes: Text[3,9] value="a  b  "
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a  b  </p>
```

## prints {"mode":"minify"}: code

```
<p>a  b  
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<p>a b 
```
