## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] at-keyword[6,12|7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[6,19] name="media" name[7,12] block[17,19]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Ident[13,16] value="all"
      prelude[2]: Whitespace[16,17] value=" "
    declarations: Declaration[22,32] name="--foo" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
  }
  --foo: red;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red}
```

## prints {"mode":"copy"}: code

```
a {

 @media all {} 
 --foo: red;}
```
