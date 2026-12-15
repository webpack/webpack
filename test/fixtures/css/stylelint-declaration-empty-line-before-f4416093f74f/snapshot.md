## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,7] block[5,7]
      prelude: Ident[4,5] value="a"
    declarations[0]: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
    declarations[1]: Declaration[24,34] name="color" name[24,29] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  a {
  }

  color: red;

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
a{} 

 color: red;

color: red;}
```
