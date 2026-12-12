## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] hash[7,14|8,14]# end=14
```

## parses: tree

```
Stylesheet[0,14]
```

## parses: errors

```
error[14,14]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
color: #ff0000
```
