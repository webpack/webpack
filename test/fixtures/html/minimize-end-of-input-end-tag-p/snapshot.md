## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,32|28,31] text[32,64] error[67,67]:eof-in-tag close[64,67|66,67] end=67
```

## parses: tree

```
Document[0,67]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,67] name="html" name[16,20] content[21,67] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,67] name="body" name[22,26] content[27,67] startTag[21,27]
      childNodes: Element[27,67] name="div" name[28,31] content[32,67] startTag[27,32]
        childNodes: Text[32,64] value="an end tag the input ends inside"
```

## parses: errors

```
error[67,67]:eof-in-tag warning[67,67]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><body><div>an end tag the input ends inside</div></body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><div>an end tag the input ends inside</div></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><body><div>an end tag the input ends inside</p
```
