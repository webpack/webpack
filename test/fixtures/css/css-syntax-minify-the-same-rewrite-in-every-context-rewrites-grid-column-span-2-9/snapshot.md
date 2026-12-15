## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,26] colon[26,27] number[27,28]integer delim[28,29] number[29,30]integer right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="layer" name[1,6] block[11,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,31] block[14,31]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,30] name="grid-column" name[15,26] value[27,30]
        value[0]: Number[27,28] value=1 integer value[27,28]
        value[1]: Delim[28,29] value="/"
        value[2]: Number[29,30] value=3 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    grid-column: 1/3;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{grid-column:1/3}}
```
