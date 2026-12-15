## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,19] comma[19,20] whitespace[20,21] ident[21,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="animation" name[4,13] value[15,33]
      value[0]: Ident[15,19] value="none"
      value[1]: Comma[19,20] value=","
      value[2]: Whitespace[20,21] value=" "
      value[3]: Ident[21,33] value="my-animation"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: none, my-animation;
}

```

## prints {"mode":"minify"}: code

```
a{animation:none,my-animation}
```

## prints {"mode":"copy"}: code

```
a { animation: none, my-animation; }
```
