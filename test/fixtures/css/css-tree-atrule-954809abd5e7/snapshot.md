## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,9] ident[9,10] whitespace[10,12] ident[12,13] whitespace[13,15] left-curly-bracket[15,16] whitespace[16,18] ident[18,19] whitespace[19,21] left-curly-bracket[21,22] whitespace[22,24] ident[24,25] whitespace[25,27] colon[27,28] whitespace[28,30] ident[30,31] whitespace[31,33] right-curly-bracket[33,34] whitespace[34,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="atrule" name[1,7] block[15,37]
    prelude[0]: Whitespace[7,9] value="  "
    prelude[1]: Ident[9,10] value="x"
    prelude[2]: Whitespace[10,12] value="  "
    prelude[3]: Ident[12,13] value="y"
    prelude[4]: Whitespace[13,15] value="  "
    rules: QualifiedRule[18,34] block[21,34]
      prelude[0]: Ident[18,19] value="s"
      prelude[1]: Whitespace[19,21] value="  "
      declarations: Declaration[24,33] name="p" name[24,25] value[30,31]
        value: Ident[30,31] value="v"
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
@atrule  x  y  {  s  {  p  :  v  }  }
```
