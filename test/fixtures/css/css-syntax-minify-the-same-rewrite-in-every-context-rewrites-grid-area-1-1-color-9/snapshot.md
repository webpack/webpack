## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] semicolon[24,25] ident[25,34] colon[34,35] number[35,36]integer delim[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="layer" name[1,6] block[11,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,39] block[14,39]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
      declarations[1]: Declaration[25,38] name="grid-area" name[25,34] value[35,38]
        value[0]: Number[35,36] value=2 integer value[35,36]
        value[1]: Delim[36,37] value="/"
        value[2]: Number[37,38] value=1 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    color: red;
    grid-area: 2/1;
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
@layer base{.a{color:red;grid-area:2/1}}
```
