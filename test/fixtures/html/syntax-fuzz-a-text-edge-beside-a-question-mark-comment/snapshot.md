## tokenizes: tokens

```
warning[4,5]:missing-end-tag-name text[0,2] comment[5,9|6,8|5,6]< text[9,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,2] value="a\n"
      childNodes[1]: ProcessingInstruction[5,9] name="a"
      childNodes[2]: Text[9,10] value="b"
```

## parses: errors

```
warning[4,5]:missing-end-tag-name warning[0,2]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a
<?a>b
```

## prints {"mode":"copy"}: code

```
a
</><?a>b
```
