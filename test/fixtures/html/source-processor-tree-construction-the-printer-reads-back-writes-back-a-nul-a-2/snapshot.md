## tokenizes: tokens

```
warning[6,7]:unexpected-null-character comment[0,10|1,9|0,1]< open[10,13|11,12] end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: ProcessingInstruction[0,10] name="pi" value="a�b"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,13] name="p" name[11,12] content[13,13] startTag[10,13]
```

## parses: errors

```
warning[6,7]:unexpected-null-character warning[10,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
"<?pi a\u0000b?><p></p>"
```

## prints {"mode":"minify"}: code

```
"<?pi a\u0000b?><p>"
```

## prints {"mode":"copy"}: code

```
"<?pi a\u0000b?><p>"
```
