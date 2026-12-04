## tokenizes: tokens

```
close[0,9|2,8] error[16,16]:eof-in-comment comment[9,16|13,16|9,13]<!-- end=16
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[9,16] value="<b>"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-end-tag warning[0,9]:unexpected-end-tag-before-html error[16,16]:eof-in-comment
```

## parses {"options":{"fragmentContext":"script"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,16] value="</script><!--<b>"
```

## parses {"options":{"fragmentContext":"script"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[16,16]:expected-named-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"script"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,16] value=\"</script><!--<b>\""]}
```
