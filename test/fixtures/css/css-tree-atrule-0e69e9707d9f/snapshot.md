## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="test" name[1,5] block[10,15]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,7] value="x"
    prelude[2]: Whitespace[7,8] value=" "
    prelude[3]: Ident[8,9] value="y"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[11,14] name="p" name[11,12] value[13,14]
      value: Ident[13,14] value="v"
```

## prints {"mode":"beautify"}: code

```
@test x y {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
@test x y{p:v}
```

## prints {"mode":"copy"}: code

```
@test x y {p:v}
```
