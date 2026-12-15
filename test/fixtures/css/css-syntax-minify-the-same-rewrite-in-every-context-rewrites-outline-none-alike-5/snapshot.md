## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,22] colon[22,23] ident[23,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="layer" name[1,6] block[11,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,28] block[14,28]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,27] name="outline" name[15,22] value[23,27]
        value: Ident[23,27] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    outline: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{outline:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{outline:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{outline:none}}
```
