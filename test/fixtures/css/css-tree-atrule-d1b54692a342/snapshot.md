## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,9] left-curly-bracket[9,10] whitespace[10,12] ident[12,13] whitespace[13,15] left-curly-bracket[15,16] whitespace[16,18] ident[18,19] whitespace[19,21] colon[21,22] whitespace[22,24] ident[24,25] whitespace[25,27] right-curly-bracket[27,28] whitespace[28,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="atrule" name[1,7] block[9,31]
    prelude: Whitespace[7,9] value="  "
    rules: QualifiedRule[12,28] block[15,28]
      prelude[0]: Ident[12,13] value="s"
      prelude[1]: Whitespace[13,15] value="  "
      declarations: Declaration[18,27] name="p" name[18,19] value[24,25]
        value: Ident[24,25] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule {
  s {
    p: v;
  }
}

```

## prints {"mode":"minify"}: code

```
@atrule{s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule  {  s  {  p  :  v  }  }
```
