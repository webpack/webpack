## tokenizes: tokens

```
comment[0,4|1,3|0,1]< text[4,5] error[7,7]:eof-in-processing-instruction comment[5,7|6,7|5,6]< end=7
```

## parses: tree

```
Document[0,7]
  childNodes[0]: ProcessingInstruction[0,4] name="a"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[4,5] value="x"
```

## parses: errors

```
warning[4,5]:expected-doctype-but-got-chars error[7,7]:eof-in-processing-instruction
```

## prints {"mode":"beautify"}: code

```
<?a>x
```

## prints {"mode":"copy"}: code

```
<?a>x<?
```
