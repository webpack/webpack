## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] ident[4,5] right-square-bracket[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="c"
    prelude[5]: RightSquareBracket[5,6] value="]"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
a b c] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a b c]{color:red}
```

## prints {"mode":"copy"}: code

```
a b c]{color:red}
```
