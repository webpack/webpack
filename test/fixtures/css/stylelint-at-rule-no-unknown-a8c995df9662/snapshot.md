## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] at-keyword[32,41|33,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,54] colon[54,55] whitespace[55,56] number[56,58]integer semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="font-feature-values" name[1,20] block[30,63]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,25] value="Font"
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="One"
    prelude[4]: Whitespace[29,30] value=" "
    rules: AtRule[32,61] name="styleset" name[33,41] block[42,61]
      prelude: Whitespace[41,42] value=" "
      declarations: Declaration[44,58] name="nice-style" name[44,54] value[56,58]
        value: Number[56,58] value=12 integer value[56,58]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values Font One{@styleset{nice-style:12}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values Font One { @styleset { nice-style: 12; } }
```
