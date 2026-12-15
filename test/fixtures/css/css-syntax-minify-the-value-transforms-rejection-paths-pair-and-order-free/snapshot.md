## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,31] colon[31,32] ident[32,36] semicolon[36,37] ident[37,50] colon[50,51] ident[51,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[1,64]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="outline-width" name[2,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    declarations[1]: Declaration[18,36] name="outline-style" name[18,31] value[32,36]
      value: Ident[32,36] value="none"
    declarations[2]: Declaration[37,63] name="outline-color" name[37,50] value[51,63]
      value: Ident[51,63] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 0;
  outline-style: none;
  outline-color: currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{outline:0 currentcolor}
```

## prints {"mode":"copy"}: code

```
a{outline-width:0;outline-style:none;outline-color:currentcolor}
```
