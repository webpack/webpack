## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] ident[31,38] colon[38,39] function[39,43|39,42] ident[43,62] right-parenthesis[62,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="starting-style" name[1,15] block[15,65]
    rules: QualifiedRule[16,64] block[18,64]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,30] name="padding" name[19,26] value[27,30]
        value: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
      declarations[1]: Declaration[31,63] name="padding" name[31,38] value[39,63]
        value: Function[39,63] name="env" name[39,42]
          value: Ident[43,62] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{padding:1px;padding:env(safe-area-inset-top)}}
```
