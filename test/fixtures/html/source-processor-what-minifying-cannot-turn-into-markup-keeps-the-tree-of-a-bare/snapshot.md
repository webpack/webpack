## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,23|25,25|24,25|25,26]" warning[27,28]:unexpected-equals-sign-before-attribute-name warning[28,29]:unexpected-character-in-attribute-name attr[27,29|-1,-1] open[15,30|16,17] text[30,43] close[43,47|45,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,47] name="p" name[16,17] content[30,43] startTag[15,30] endTag[43,47]
        attributes[0]: Attribute[18,26] name="class" name[18,23] value[25,25]
        attributes[1]: Attribute[27,29] name="=\"" name[27,29]
        childNodes: Text[30,43] value="\" title=\"a\">x"
```

## parses: errors

```
warning[27,28]:unexpected-equals-sign-before-attribute-name warning[28,29]:unexpected-character-in-attribute-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p class="" =">" title="a">x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p class="" ="="">" title="a">x
```
