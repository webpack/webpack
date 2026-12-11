## tokenizes: tokens

```
open[0,5|1,4] comment[5,15|9,12|5,9]<!-- text[15,17] close[17,23|19,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="pre" name[1,4] content[5,17] startTag[0,5] endTag[17,23]
        childNodes[0]: Comment[5,15] value=" c "
        childNodes[1]: Text[15,17] value="\nx"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre><!-- c -->
x</pre>
```

## prints {"mode":"minify"}: code

```
<pre>

x</pre>
```
