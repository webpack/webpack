## tokenizes: tokens

```
open[0,3|1,2] text[3,6] close[6,10|8,9] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="p" name[1,2] content[3,6] startTag[0,3] endTag[6,10]
        childNodes: Text[3,6] value="a\tb"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a	b</p>
```

## prints {"mode":"minify"}: code

```
<p>a	b
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<p>a b
```
