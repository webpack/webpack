## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,37] semicolon[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,16] name="--foo" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[27,37] name="--bar" name[27,32] value[34,37]
      value: Ident[34,37] value="red"
    rules: QualifiedRule[19,23] block[21,23]
      prelude[0]: Ident[19,20] value="a"
      prelude[1]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  a {
  }

  --bar: red;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;--bar:red}
```

## prints {"mode":"copy"}: code

```
a {

 --foo: red;
 a {} 

 --bar: red;}
```
