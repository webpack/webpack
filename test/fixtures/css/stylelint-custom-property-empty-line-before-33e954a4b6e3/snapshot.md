## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,13] ident[13,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[5,9] block[7,9]
      prelude[0]: Ident[5,6] value="a"
      prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[13,23] name="--foo" name[13,18] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  a {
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
 a {} 

 --foo: red;}
```
