## tokenizes: tokens

```
whitespace[0,1] ident[1,4] colon[4,5] function[5,9|5,8] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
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
 foo:bar(x {}
```
