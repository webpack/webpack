## tokenizes: tokens

```
open[0,5|1,3|3,4]/ end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,5] name="br" selfClosing name[1,3] content[5,5] startTag[0,5]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br />
```

## prints {"mode":"minify"}: code

```
<br>
```

## prints {"mode":"copy"}: code

```
<br/>
```
