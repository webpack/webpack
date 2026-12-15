## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,24] colon[24,25] number[25,26]integer delim[26,27] number[27,28]integer semicolon[28,29] ident[29,34] colon[34,35] ident[35,38] semicolon[38,39] ident[39,53] colon[53,54] number[54,55]integer right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="layer" name[1,6] block[11,57]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,56] block[14,56]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,28] name="grid-area" name[15,24] value[25,28]
        value[0]: Number[25,26] value=1 integer value[25,26]
        value[1]: Delim[26,27] value="/"
        value[2]: Number[27,28] value=1 integer value[27,28]
      declarations[1]: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
      declarations[2]: Declaration[39,55] name="grid-row-start" name[39,53] value[54,55]
        value: Number[54,55] value=2 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{grid-area:1/1;color:red;grid-row-start:2}}
```
