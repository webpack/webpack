## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="atrule" name[1,7] block[12,20]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,9] value="x"
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: Ident[10,11] value="y"
    prelude[4]: Whitespace[11,12] value=" "
    rules: QualifiedRule[13,19] block[14,19]
      prelude: Ident[13,14] value="s"
      declarations: Declaration[15,18] name="p" name[15,16] value[17,18]
        value: Ident[17,18] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule x y {
  s {
    p: v;
  }
}

```

## prints {"mode":"minify"}: code

```
@atrule x y{s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule x y {s{p:v}}
```
