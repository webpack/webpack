## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,26] colon[26,27] ident[27,31] whitespace[31,32] number[32,33]integer delim[33,34] number[34,35]integer semicolon[35,36] ident[36,53] colon[53,54] number[54,55]integer right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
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
      declarations[0]: Declaration[15,35] name="grid-column" name[15,26] value[27,35]
        value[0]: Ident[27,31] value="span"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Number[32,33] value=2 integer value[32,33]
        value[3]: Delim[33,34] value="/"
        value[4]: Number[34,35] value=3 integer value[34,35]
      declarations[1]: Declaration[36,55] name="grid-column-start" name[36,53] value[54,55]
        value: Number[54,55] value=1 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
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
@layer base{.a{grid-column:span 2/3;grid-column-start:1}}
```
