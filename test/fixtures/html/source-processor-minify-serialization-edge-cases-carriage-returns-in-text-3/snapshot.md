## tokenizes: tokens

```
open[0,3|1,2] text[3,7] close[7,11|9,10] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="p" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
        childNodes: Text[3,7] value="a\n\nb"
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

## prints {"mode":"copy"}: code

```
"<p>a\r\rb</p>"
```
