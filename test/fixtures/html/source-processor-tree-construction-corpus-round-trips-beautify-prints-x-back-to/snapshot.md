## tokenizes: tokens

```
error[6,6]:eof-in-comment comment[0,6|4,6|0,4]<!-- end=6
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,6] value="-x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[6,6]:eof-in-comment warning[6,6]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!---x-->
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Comment[0,6] value="-x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
error[6,6]:eof-in-comment warning[6,6]:expected-doctype-but-got-eof
```
