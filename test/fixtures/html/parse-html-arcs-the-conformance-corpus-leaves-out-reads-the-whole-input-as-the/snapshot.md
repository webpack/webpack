## tokenizes: tokens

```
warning[1,2]:unexpected-null-character text[0,2] close[2,13|4,12] warning[13,14]:unexpected-null-character text[13,14] open[14,17|15,16] text[17,22] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,2] value="a"
      childNodes[1]: Element[14,22] name="b" name[15,16] content[17,22] startTag[14,17]
        childNodes: Text[17,22] value="&"
```

## parses: errors

```
warning[1,2]:unexpected-null-character warning[0,2]:expected-doctype-but-got-chars warning[1,2]:invalid-codepoint warning[2,13]:unexpected-end-tag warning[13,14]:unexpected-null-character warning[13,14]:invalid-codepoint warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
a<b>&</b>
```

## parses {"options":{"fragmentContext":"textarea"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,22] value="a�</textarea>�<b>&"
```

## parses {"options":{"fragmentContext":"textarea"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[1,2]:unexpected-null-character warning[22,22]:expected-named-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"textarea"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,22] value=\"a�</textarea>�<b>&\""]}
```
