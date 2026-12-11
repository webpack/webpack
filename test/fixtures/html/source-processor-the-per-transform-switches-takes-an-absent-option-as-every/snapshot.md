## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,12|8,11] comment[12,22|16,19|12,16]<!-- end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="div" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value="a"
      childNodes[1]: Comment[12,22] value=" c "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>a</div><!-- c -->
```

## prints {"mode":"minify"}: code

```
<div>a</div>
```

## prints {"mode":"minify","transforms":{}}: code

```
<div>a</div>
```
