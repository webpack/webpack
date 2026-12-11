## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,8] hash[8,15|9,15]# whitespace[15,16] semicolon[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## parses: errors

```
error[17,17]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
color:red
```

## prints {"mode":"copy"}: code

```
color:  #ff0000 ;
```
