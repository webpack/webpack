## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,26] left-curly-bracket[26,27] at-keyword[27,36|28,36] left-curly-bracket[36,37] ident[37,47] colon[47,48] number[48,49]integer whitespace[49,50] number[50,51]integer semicolon[51,52] ident[52,62] colon[62,63] number[63,64]integer whitespace[64,65] number[65,66]integer whitespace[66,67] number[67,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="font-feature-values" name[1,20] block[26,70]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,26] value="fancy"
    rules: AtRule[27,69] name="styleset" name[28,36] block[36,69]
      declarations[0]: Declaration[37,51] name="MULTI-def2" name[37,47] value[48,51]
        value[0]: Number[48,49] value=2 integer value[48,49]
        value[1]: Whitespace[49,50] value=" "
        value[2]: Number[50,51] value=6 integer value[50,51]
      declarations[1]: Declaration[52,68] name="multi-def2" name[52,62] value[63,68]
        value[0]: Number[63,64] value=3 integer value[63,64]
        value[1]: Whitespace[64,65] value=" "
        value[2]: Number[65,66] value=4 integer value[65,66]
        value[3]: Whitespace[66,67] value=" "
        value[4]: Number[67,68] value=5 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values fancy {
  @styleset {
    MULTI-def2: 2 6;
    multi-def2: 3 4 5;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values fancy{@styleset{MULTI-def2:2 6;multi-def2:3 4 5}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values fancy{@styleset{MULTI-def2:2 6;multi-def2:3 4 5}}
```
