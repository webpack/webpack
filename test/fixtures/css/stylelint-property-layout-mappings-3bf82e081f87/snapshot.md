## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="scroll-margin-inline-start" name[4,30] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  scroll-margin-inline-start: 0;
}

```

## prints {"mode":"minify"}: code

```
a{scroll-margin-inline-start:0}
```

## prints {"mode":"copy"}: code

```
a { scroll-margin-inline-start: 0; }
```
