## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,26] colon[26,27] ident[27,33] whitespace[33,34] ident[34,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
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
      declarations: Declaration[15,38] name="column-rule" name[15,26] value[27,38]
        value[0]: Ident[27,33] value="medium"
        value[1]: Whitespace[33,34] value=" "
        value[2]: Ident[34,38] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    column-rule: medium none;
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
@layer base{.a{column-rule:medium none}}
```
