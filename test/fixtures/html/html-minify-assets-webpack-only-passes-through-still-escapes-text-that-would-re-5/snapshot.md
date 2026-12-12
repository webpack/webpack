## tokenizes: tokens

```
open[0,3|1,2] warning[5,6]:invalid-first-character-of-tag-name text[3,5] comment[5,13|9,10|5,9]<!-- close[13,17|15,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="p" name[1,2] content[3,13] startTag[0,3] endTag[13,17]
        childNodes[0]: Text[3,5] value="a<"
        childNodes[1]: Comment[5,13] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[5,6]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<p>a&lt;<!--c--></p>
```

## prints {"mode":"minify"}: code

```
<p>a<
```

## prints {"mode":"copy"}: code

```
<p>a<<!--c--></p>
```
