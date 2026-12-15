## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[5,9] block[7,9]
      prelude[0]: Ident[5,6] value="a"
      prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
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
 a {} 
 color: red;}
```
