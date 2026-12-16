## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] warning[69,72]:disallowed-processing-instruction-target text[30,67] comment[67,83|68,83|67,68]< end=83
```

## parses: tree

```
Document[0,83]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,83] name="html" name[16,20] content[21,83] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,83] name="body" name[22,26] content[27,83] startTag[21,27]
      childNodes: Element[27,83] name="p" name[28,29] content[30,83] startTag[27,30]
        childNodes[0]: Text[30,67] value="a bogus comment the input ends inside"
        childNodes[1]: Comment[67,83] value="?xml version=\"1"
```

## parses: errors

```
warning[69,72]:disallowed-processing-instruction-target
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><body
    ><p>a bogus comment the input ends inside<?xml version="1></p></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><p>a bogus comment the input ends inside<?xml version="1></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><body><p>a bogus comment the input ends inside<?xml version="1
```
