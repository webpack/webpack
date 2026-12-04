## tokenizes: tokens

```
text[0,1] close[1,9|3,8] open[9,12|10,11] text[12,19] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[9,19] name="b" name[10,11] content[12,19] startTag[9,12]
        childNodes: Text[12,19] value="&\n"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,9]:unexpected-end-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
a<b>&
</b>
```

## parses {"options":{"fragmentContext":"style"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,19] value="a</style><b>&amp;\n"
```

## parses {"options":{"fragmentContext":"style"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[19,19]:expected-named-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"style"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,19] value=\"a</style><b>&amp;\\n\""]}
```
