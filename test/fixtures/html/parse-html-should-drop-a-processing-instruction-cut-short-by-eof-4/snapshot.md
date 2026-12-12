## tokenizes: tokens

```
open[0,6|1,5] text[6,7] error[15,15]:eof-in-processing-instruction comment[7,15|8,15|7,8]< end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,15] name="body" name[1,5] content[6,15] startTag[0,6]
      childNodes: Text[6,7] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[15,15]:eof-in-processing-instruction
```

## prints {"mode":"beautify"}: code

```
<body>x</body>
```

## prints {"mode":"copy"}: code

```
<body>x<?t data
```
