## tokenizes: tokens

```
function[0,2|0,1] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] end=13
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
a({color:red}
```
