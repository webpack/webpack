## tokenizes: tokens

```
error[8,8]:eof-in-tag attr[4,8|-1,-1] close[0,8|2,3] end=8
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[8,8]:eof-in-tag warning[8,8]:expected-doctype-but-got-eof
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
error[8,8]:eof-in-tag warning[8,8]:expected-doctype-but-got-eof
```
