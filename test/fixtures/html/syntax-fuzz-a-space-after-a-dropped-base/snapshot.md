## tokenizes: tokens

```
text[0,1] open[1,7|2,6] text[7,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value=">"
      childNodes[1]: Element[1,7] name="base" selfClosing name[2,6] content[7,7] startTag[1,7]
      childNodes[2]: Text[7,8] value="a"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
><base />a
```

## prints {"mode":"minify"}: code

```
><base>a
```

## prints {"mode":"copy"}: code

```
><base>a
```
