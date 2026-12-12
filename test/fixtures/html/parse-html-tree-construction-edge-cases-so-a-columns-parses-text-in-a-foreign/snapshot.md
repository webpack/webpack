## tokenizes: tokens

```
text[0,1] open[1,6|2,5] text[6,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="x"
      childNodes[1]: Element[1,7] name="div" name[2,5] content[6,7] startTag[1,6]
        childNodes: Text[6,7] value="y"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[7,7]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
x<div>y</div>
```

## parses {"options":{"fragmentContext":"svg"}}: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Text[0,1] value="x"
    childNodes[1]: Element[1,7] name="div" name[2,5] content[6,7] startTag[1,6]
      childNodes: Text[6,7] value="y"
```

## parses {"options":{"fragmentContext":"svg"}}: errors

```
warning[7,7]:expected-closing-tag-but-got-eof
```

## prints {"mode":"copy"}: code

```
x<div>y
```
