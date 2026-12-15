## tokenizes: tokens

```
ident[0,1] comma[1,2] at-keyword[2,9|3,9] whitespace[9,10] string[10,13|11,12] semicolon[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[15,20]
    prelude[0]: Ident[0,1] value="z"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: AtKeyword[2,9] value="import" name[3,9]
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: String[10,13] value="x" value[11,12]
    prelude[5]: Semicolon[13,14] value=";"
    prelude[6]: Ident[14,15] value="a"
    declarations: Declaration[16,19] name="b" name[16,17] value[18,19]
      value: Ident[18,19] value="c"
```

## prints {"mode":"beautify"}: code

```
z,
@import "x";a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
z,@import "x";a{b:c}
```

## prints {"mode":"copy"}: code

```
z,@import "x";a{b:c}
```
