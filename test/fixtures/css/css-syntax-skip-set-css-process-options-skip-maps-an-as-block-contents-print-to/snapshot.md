## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,8] hash[8,15|9,15]# end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents","source":"style","content":"color:  #ff0000"}: code

```
color:red
```

## prints {"mode":"copy"}: code

```
color:  #ff0000
```

## prints {"mode":"minify","as":"block-contents","map":true}: map

```
1:0 color:red <- 1:0
```
