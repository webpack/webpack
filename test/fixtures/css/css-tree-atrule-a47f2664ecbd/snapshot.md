## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,9] comma[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] function[13,15|13,14] number[15,16]integer number[16,18]integer right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] ident[25,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="atrule" name[1,7] block[20,28]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,9] value="x"
    prelude[2]: Comma[9,10] value=","
    prelude[3]: Whitespace[10,11] value=" "
    prelude[4]: Ident[11,12] value="y"
    prelude[5]: Whitespace[12,13] value=" "
    prelude[6]: Function[13,19] name="f" name[13,14]
      value[0]: Number[15,16] value=1 integer value[15,16]
      value[1]: Number[16,18] value=2 integer value[16,18]
    prelude[7]: Whitespace[19,20] value=" "
    rules: QualifiedRule[21,27] block[22,27]
      prelude: Ident[21,22] value="s"
      declarations: Declaration[23,26] name="p" name[23,24] value[25,26]
        value: Ident[25,26] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule x, y f(1+2) {
  s {
    p: v;
  }
}

```

## prints {"mode":"minify"}: code

```
@atrule x,y f(1+2){s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule x, y f(1+2) {s{p:v}}
```
