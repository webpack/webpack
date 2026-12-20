## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="layer" name[1,6] block[11,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,33] block[14,33]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,32] name="border-block" name[15,27] value[28,32]
        value: Ident[28,32] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{border-block:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{border-block:none}}
```
