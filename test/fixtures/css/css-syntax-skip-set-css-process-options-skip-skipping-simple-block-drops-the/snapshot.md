## tokenizes: tokens

```
ident[0,1] colon[1,2] whitespace[2,3] ident[3,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer whitespace[9,10] ident[10,13] right-parenthesis[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
```

## parses: errors

```
error[14,14]:eof-in-qualified-rule
```

## prints {"as":"block-contents","skip":{"types":["SimpleBlock"]},"visit":{"exit":false}}: visits

```
Declaration[0,14]
Ident[3,6]
```

## prints {"mode":"copy"}: code

```
p: foo (7 qux)
```
