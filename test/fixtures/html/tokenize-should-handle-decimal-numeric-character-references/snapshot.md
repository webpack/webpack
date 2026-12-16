## tokenizes: tokens

```
open[0,3|1,2] text[3,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="p" name[1,2] content[3,18] startTag[0,3] endTag[18,22]
        childNodes: Text[3,18] value="ABC"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>&#65;&#66;&#67;</p>
```

## prints {"mode":"minify"}: code

```
<p>ABC
```

## prints {"mode":"copy"}: code

```
<p>&#65;&#66;&#67;</p>
```
