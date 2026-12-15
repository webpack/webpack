## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] semicolon[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[25,35] name="color" name[25,30] value[32,35]
      value: Ident[32,35] value="red"
    rules: QualifiedRule[18,22] block[20,22]
      prelude[0]: Ident[18,19] value="a"
      prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  a {
  }
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a {
 color: red;
 a {} 
 color: red;}
```
