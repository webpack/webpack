## tokenizes: tokens

```
open[0,3|1,2] warning[5,6]:absence-of-digits-in-numeric-character-reference warning[9,10]:absence-of-digits-in-numeric-character-reference text[3,10] close[10,14|12,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes: Text[3,10] value="&#;&#x;"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[5,6]:absence-of-digits-in-numeric-character-reference warning[9,10]:absence-of-digits-in-numeric-character-reference
```

## prints {"mode":"beautify"}: code

```
<p>&amp;#;&amp;#x;</p>
```

## prints {"mode":"minify"}: code

```
<p>&#;&amp;#x;
```

## prints {"mode":"copy"}: code

```
<p>&#;&#x;</p>
```
