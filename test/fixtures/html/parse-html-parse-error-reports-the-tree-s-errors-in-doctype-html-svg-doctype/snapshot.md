## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] doctype[20,35|30,34|-1,-1|-1,-1] warning[35,36]:unexpected-null-character text[35,36] open[36,39|37,38] close[39,45|41,44] open[45,50|46,49] close[50,54|52,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,36] name="svg" svg name[16,19] content[20,36] startTag[15,20]
        childNodes: Text[35,36] value="�"
      childNodes[1]: Element[36,54] name="b" name[37,38] content[39,54] startTag[36,39]
        childNodes[0]: Element[45,50] name="svg" svg name[46,49] content[50,50] startTag[45,50]
        childNodes[1]: Element[50,54] name="p" name[51,53] content[54,50] endTag[50,54]
```

## parses: errors

```
warning[20,35]:unexpected-doctype warning[35,36]:unexpected-null-character warning[35,36]:invalid-codepoint warning[36,39]:unexpected-html-element-in-foreign-content warning[39,45]:unexpected-end-tag warning[50,54]:unexpected-html-element-in-foreign-content warning[50,54]:unexpected-end-tag warning[54,54]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE html><svg>\u0000</svg><b><svg></svg><p></p></b>"
```

## prints {"mode":"minify"}: code

```
"<!doctype html><svg>\u0000</svg><b><svg></svg><p></p></b>"
```

## prints {"mode":"copy"}: code

```
"<!DOCTYPE html><svg><!DOCTYPE html>\u0000<b></svg><svg></p>"
```
