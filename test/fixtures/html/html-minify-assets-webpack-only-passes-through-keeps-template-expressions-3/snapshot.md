## tokenizes: tokens

```
open[0,3|1,2] text[3,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="p" name[1,2] content[3,8] startTag[0,3]
        childNodes: Text[3,8] value="a & b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a & b</p>
```

## prints {"mode":"minify"}: code

```
<p>a & b
```

## prints {"mode":"copy"}: code

```
<p>a & b
```
