## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,22] colon[22,23] function[23,27|23,26] ident[27,46] right-parenthesis[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="layer" name[1,6] block[11,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,48] block[14,48]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,47] name="padding" name[15,22] value[23,47]
        value: Function[23,47] name="env" name[23,26]
          value: Ident[27,46] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{padding:env(safe-area-inset-top)}}
```
