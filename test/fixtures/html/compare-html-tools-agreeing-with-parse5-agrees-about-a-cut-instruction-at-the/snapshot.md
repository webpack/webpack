## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] error[13,13]:eof-in-processing-instruction comment[8,13|9,13|8,9]< end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag error[13,13]:eof-in-processing-instruction
```

## prints {"mode":"beautify"}: code

```
<p>a</p>
```

## prints {"mode":"minify"}: code

```
<p>a
```

## prints {"mode":"copy"}: code

```
<p>a</p><?x y
```
