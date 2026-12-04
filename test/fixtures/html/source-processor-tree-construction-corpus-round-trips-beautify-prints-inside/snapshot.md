## tokenizes: tokens

```
comment[0,25|4,22|0,4]<!-- end=25
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,25] value=" inside </script> "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[25,25]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify","fragmentContext":"script"}: code

```
<!-- inside </script> -->
```

## parses {"options":{"fragmentContext":"script","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,25] value="<!-- inside </script> -->"
```

## parses {"options":{"fragmentContext":"script","scripting":true}}: errors

```
warning[25,25]:expected-named-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"script"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,25] value="<!-- inside </script> -->"
```

## parses {"options":{"fragmentContext":"script"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[25,25]:expected-named-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"script"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,25] value=\"<!-- inside </script> -->\""]}
```
