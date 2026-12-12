## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,9|6,8] text[9,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,5] name="li" name[1,3] content[4,5] startTag[0,4]
        childNodes: Text[4,5] value="x"
      childNodes[1]: Element[5,10] name="li" name[6,8] content[9,10] startTag[5,9]
        childNodes: Text[9,10] value="y"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<li>x</li><li>y</li>
```

## prints {"mode":"minify"}: code

```
<li>x<li>y
```

## prints {"mode":"copy"}: code

```
<li>x<li>y
```
