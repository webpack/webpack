## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] warning[24,25]:unexpected-character-in-attribute-name attr[23,25|27,27|26,27|27,28]" warning[28,29]:missing-whitespace-between-attributes attr[28,32|33,43] attr[44,49|-1,-1] attr[50,55|-1,-1] open[15,56|16,22] text[56,57] close[57,66|59,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,66] name="script" name[16,22] content[56,57] startTag[15,56] endTag[57,66]
        attributes[0]: Attribute[23,28] name="a'" name[23,25] value[27,27]
        attributes[1]: Attribute[28,43] name="type" value="text/plain" name[28,32] value[33,43]
        attributes[2]: Attribute[44,49] name="{{x}}" name[44,49]
        childNodes: Text[56,57] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[24,25]:unexpected-character-in-attribute-name warning[28,29]:missing-whitespace-between-attributes
```

## prints {"mode":"beautify"}: code

```
<!doctype html><script a'=""type=text/plain {{x}} {{x}}>x</script>
```
