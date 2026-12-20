## tokenizes: tokens

```
ident[0,1] colon[1,2] whitespace[2,3] number[3,4]integer whitespace[4,5] ident[5,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
```

## parses: errors

```
error[8,8]:eof-in-qualified-rule
```

## prints {"as":"block-contents","skip":{"types":["Number"]},"visit":{"types":["Number","Ident"],"fields":["value"],"exit":false}}: visits

```
Ident[5,8] value="foo"
```

## prints {"mode":"copy"}: code

```
p: 1 foo
```
