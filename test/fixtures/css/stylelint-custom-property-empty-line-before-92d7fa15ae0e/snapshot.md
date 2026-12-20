## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,34] ident[34,39] colon[39,40] whitespace[40,41] ident[41,44] semicolon[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,15] name="--foo" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    declarations[1]: Declaration[34,44] name="--bar" name[34,39] value[41,44]
      value: Ident[41,44] value="red"
    rules: AtRule[18,31] name="media" name[19,24] block[29,31]
      prelude[0]: Whitespace[24,25] value=" "
      prelude[1]: Ident[25,28] value="all"
      prelude[2]: Whitespace[28,29] value=" "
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
