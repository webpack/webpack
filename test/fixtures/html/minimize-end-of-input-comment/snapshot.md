## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] text[30,73] error[91,91]:eof-in-comment comment[73,91|77,91|73,77]<!-- end=91
```

## parses: tree

```
Document[0,91]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,91] name="html" name[16,20] content[21,91] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,91] name="body" name[22,26] content[27,91] startTag[21,27]
      childNodes: Element[27,91] name="p" name[28,29] content[30,91] startTag[27,30]
        childNodes[0]: Text[30,73] value="a conditional comment the input ends inside"
        childNodes[1]: Comment[73,91] value="[if IE 8]><p>x"
```

## parses: errors

```
error[91,91]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><body
    ><p
      >a conditional comment the input ends inside<!--[if IE 8]><p>x--></p
    ></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><p>a conditional comment the input ends inside<!--[if IE 8]><p>x--></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><body><p>a conditional comment the input ends inside<!--[if IE 8]><p>x
```
