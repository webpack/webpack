## tokenizes: tokens

```
text[0,1] open[1,4|2,3] text[4,5] close[5,9|7,8] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,9] name="b" name[2,3] content[4,5] startTag[1,4] endTag[5,9]
        childNodes: Text[4,5] value="x"
```

## parses: errors

```
warning[1,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<b>x</b>
```

## prints {"mode":"beautify","fragmentContext":"div"}: code

```
 <b>x</b>
```

## prints {"mode":"minify","fragmentContext":"div"}: code

```
 <b>x</b>
```

## prints {"mode":"minify","transforms":{"comments":true},"fragmentContext":"div"}: code

```
 <b>x</b>
```

## parses {"options":{"fragmentContext":"div","scripting":true}}: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Text[0,1] value=" "
    childNodes[1]: Element[1,9] name="b" name[2,3] content[4,5] startTag[1,4] endTag[5,9]
      childNodes: Text[4,5] value="x"
```

## prints {"mode":"copy"}: code

```
 <b>x</b>
```
