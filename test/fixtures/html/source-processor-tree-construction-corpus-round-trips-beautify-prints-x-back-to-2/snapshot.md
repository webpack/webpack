## tokenizes: tokens

```
comment[0,9|4,6|0,4]<!-- end=9
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,9] value="-x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[9,9]:expected-doctype-but-got-eof
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Comment[0,9] value="-x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[9,9]:expected-doctype-but-got-eof
```
