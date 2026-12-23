## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer whitespace[25,26] number[26,27]integer dimension[27,32|27,30|30,32]integer semicolon[32,33] ident[33,40] colon[40,41] number[41,42]integer semicolon[42,43] ident[43,53] colon[53,54] ident[54,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="layer" name[1,6] block[11,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,59] block[14,59]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,32] name="margin" name[15,21] value[22,32]
        value[0]: Number[22,23] value=0 integer value[22,23]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Number[24,25] value=0 integer value[24,25]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Number[26,27] value=0 integer value[26,27]
        value[5]: Dimension[27,32] name="px" value=-15 integer name[30,32] value[27,30]
      declarations[1]: Declaration[33,42] name="padding" name[33,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
      declarations[2]: Declaration[43,58] name="list-style" name[43,53] value[54,58]
        value: Ident[54,58] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
