## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="ul" name[1,3] content[4,9] startTag[0,4] endTag[9,14]
        childNodes: Element[4,9] name="li" name[5,7] content[8,9] startTag[4,8]
          childNodes: Text[8,9] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>x</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>x</ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>x</ul>
```
