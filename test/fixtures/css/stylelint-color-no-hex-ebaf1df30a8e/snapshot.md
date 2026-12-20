## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] ident[14,19] comma[19,20] ident[20,25] comma[25,26] hash[26,33|27,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="something" name[4,13] value[14,33]
      value[0]: Ident[14,19] value="black"
      value[1]: Comma[19,20] value=","
      value[2]: Ident[20,25] value="white"
      value[3]: Comma[25,26] value=","
      value[4]: Hash[26,33] value="12345a" name[27,33]
```

## prints {"mode":"beautify"}: code

```
a {
  something: black, white, #12345a;
}

```

## prints {"mode":"minify"}: code

```
a{something:black,white,#12345a}
```

## prints {"mode":"copy"}: code

```
a { something:black,white,#12345a; }
```
