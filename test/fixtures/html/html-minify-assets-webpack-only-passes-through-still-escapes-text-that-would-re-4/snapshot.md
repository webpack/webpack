## tokenizes: tokens

```
open[0,3|1,2] warning[5,6]:invalid-first-character-of-tag-name text[3,5] close[5,9|7,8] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,9] name="p" name[1,2] content[3,5] startTag[0,3] endTag[5,9]
        childNodes: Text[3,5] value="a<"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[5,6]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<p>a&lt;</p>
```

## prints {"mode":"minify"}: code

```
<p>a<
```

## prints {"mode":"copy"}: code

```
<p>a<</p>
```
