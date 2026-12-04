## tokenizes: tokens

```
comment[0,8|4,5|0,4]<!-- open[8,11|9,10] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,8] value="a"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[8,16] name="b" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
        childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[8,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<b>x</b>
```

## prints {"mode":"beautify","fragmentContext":"div"}: code

```
<!--a--><b>x</b>
```

## prints {"mode":"minify","fragmentContext":"div"}: code

```
<b>x</b>
```

## prints {"mode":"minify","transforms":{"comments":true},"fragmentContext":"div"}: code

```
<!--a--><b>x</b>
```

## parses {"options":{"fragmentContext":"div","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Comment[0,8] value="a"
    childNodes[1]: Element[8,16] name="b" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
      childNodes: Text[11,12] value="x"
```
