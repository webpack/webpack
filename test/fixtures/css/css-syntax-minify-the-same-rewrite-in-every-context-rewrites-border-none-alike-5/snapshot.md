## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="layer" name[1,6] block[11,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,27] block[14,27]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,26] name="border" name[15,21] value[22,26]
        value: Ident[22,26] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{border:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{border:none}}
```
