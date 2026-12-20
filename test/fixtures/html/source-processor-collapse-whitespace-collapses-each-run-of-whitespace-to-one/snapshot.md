## tokenizes: tokens

```
open[0,3|1,2] text[3,11] close[11,15|13,14] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="p" name[1,2] content[3,11] startTag[0,3] endTag[11,15]
        childNodes: Text[3,11] value="a   \t\n b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a   	
 b</p>
```

## prints {"mode":"minify"}: code

```
<p>a   	
 b
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<p>a b
```
