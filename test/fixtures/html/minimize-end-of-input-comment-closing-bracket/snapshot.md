## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,32|28,31] text[32,97] error[109,109]:eof-in-comment comment[97,109|101,109|97,101]<!-- end=109
```

## parses: tree

```
Document[0,109]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,109] name="html" name[16,20] content[21,109] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,109] name="body" name[22,26] content[27,109] startTag[21,27]
      childNodes: Element[27,109] name="div" name[28,31] content[32,109] startTag[27,32]
        childNodes[0]: Text[32,97] value="a conditional comment the input ends inside, on a > of its own"
        childNodes[1]: Comment[97,109] value="[if IE]>"
```

## parses: errors

```
error[109,109]:eof-in-comment warning[109,109]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><body
    ><div
      >a conditional comment the input ends inside, on a &gt; of its own<!--[if IE]>--></div
    ></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><div>a conditional comment the input ends inside, on a > of its own<!--[if IE]>--></div></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><body><div>a conditional comment the input ends inside, on a &gt; of its own<!--[if IE]>
```
