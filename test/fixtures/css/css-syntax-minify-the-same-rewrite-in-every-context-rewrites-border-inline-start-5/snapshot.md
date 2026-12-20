## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="layer" name[1,6] block[11,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,40] block[14,40]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,39] name="border-inline-start" name[15,34] value[35,39]
        value: Ident[35,39] value="none"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    border-inline-start: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{border-inline-start:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{border-inline-start:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{border-inline-start:none}}
```
