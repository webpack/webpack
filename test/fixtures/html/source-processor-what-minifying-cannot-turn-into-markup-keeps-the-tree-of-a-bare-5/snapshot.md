## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] warning[24,25]:unexpected-character-in-attribute-name attr[23,25|27,27|26,27|27,28]" warning[28,29]:missing-whitespace-between-attributes attr[28,32|34,44|33,34|44,45]" attr[46,51|-1,-1] attr[52,57|-1,-1] open[15,58|16,22] text[58,59] close[59,68|61,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,68] name="script" name[16,22] content[58,59] startTag[15,58] endTag[59,68]
        attributes[0]: Attribute[23,28] name="a'" name[23,25] value[27,27]
        attributes[1]: Attribute[28,45] name="type" value="text/plain" name[28,32] value[34,44]
        attributes[2]: Attribute[46,51] name="{{x}}" name[46,51]
        childNodes: Text[58,59] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[24,25]:unexpected-character-in-attribute-name warning[28,29]:missing-whitespace-between-attributes
```

## prints {"mode":"beautify"}: code

```
<!doctype html><script a'=""type="text/plain" {{x}} {{x}}>x</script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><script a'=""type=text/plain {{x}} {{x}}>x</script>
```
