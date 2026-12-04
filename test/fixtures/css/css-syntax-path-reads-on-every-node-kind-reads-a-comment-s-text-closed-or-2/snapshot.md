## tokenizes: tokens

```
error[2,2]:eof-in-comment comment[0,2|2,2|0,2]/* end=2
```

## parses: tree

```
Stylesheet[2,2]
```

## parses: errors

```
error[2,2]:eof-in-comment
```

## parses {"entry":"SourceProcessor","visit":{"types":["Comment"],"fields":["value"],"exit":false}}: visits

```
Comment[0,2] value=""
```
