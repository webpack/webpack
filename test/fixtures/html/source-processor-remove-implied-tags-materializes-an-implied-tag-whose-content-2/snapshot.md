## tokenizes: tokens

```
open[0,4|1,3] comment[4,12|8,9|4,8]<!-- open[12,15|13,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Comment[4,12] value="c"
      childNodes[1]: Element[12,16] name="p" name[13,14] content[15,16] startTag[12,15]
        childNodes: Text[15,16] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<body><!--c--><p>x</p></body>
```

## prints {"mode":"minify"}: code

```
<p>x
```

## prints {"mode":"minify","removeImpliedTags":true,"transforms":{"comments":{"regexp":"c"}}}: code

```
<body><!--c--><p>x
```

## prints {"mode":"copy"}: code

```
<tr><!--c--><p>x
```
