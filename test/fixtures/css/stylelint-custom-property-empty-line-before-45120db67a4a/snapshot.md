## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] semicolon[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,16] name="--foo" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[36,46] name="--bar" name[36,41] value[43,46]
      value: Ident[43,46] value="red"
    rules: AtRule[19,32] name="media" name[20,25] block[30,32]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: Ident[26,29] value="all"
      prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  @media all {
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
 @media all {} 

 --bar: red;}
```
