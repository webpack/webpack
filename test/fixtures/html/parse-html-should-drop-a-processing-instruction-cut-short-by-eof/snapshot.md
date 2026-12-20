## tokenizes: tokens

```
open[0,6|1,5] text[6,7] error[9,9]:eof-in-processing-instruction comment[7,9|8,9|7,8]< end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,9] name="body" name[1,5] content[6,9] startTag[0,6]
      childNodes: Text[6,7] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[9,9]:eof-in-processing-instruction
```

## prints {"mode":"beautify"}: code

```
<body>x</body>
```

## prints {"mode":"copy"}: code

```
<body>x<?
```
