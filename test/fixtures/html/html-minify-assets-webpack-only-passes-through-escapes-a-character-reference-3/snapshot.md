## tokenizes: tokens

```
open[0,3|1,2] text[3,8] comment[8,16|12,13|8,12]<!-- text[16,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="p" name[1,2] content[3,18] startTag[0,3] endTag[18,22]
        childNodes[0]: Text[3,8] value="a &am"
        childNodes[1]: Comment[8,16] value="c"
        childNodes[2]: Text[16,18] value="p;"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a &amp;am<!--c-->p;</p>
```

## prints {"mode":"minify"}: code

```
<p>a &amp;amp;
```

## prints {"mode":"copy"}: code

```
<p>a &am<!--c-->p;</p>
```
