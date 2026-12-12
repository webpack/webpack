## tokenizes: tokens

```
ident[0,4] colon[4,5] whitespace[5,6] hash[6,13|7,13]# end=13
```

## parses: tree

```
Stylesheet[0,13]
```

## parses: errors

```
error[13,13]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
fill: #ff0000
```
