## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,26] colon[26,27] ident[27,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="layer" name[1,6] block[11,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,32] block[14,32]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,31] name="column-rule" name[15,26] value[27,31]
        value: Ident[27,31] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    column-rule: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{column-rule:none}}
```
