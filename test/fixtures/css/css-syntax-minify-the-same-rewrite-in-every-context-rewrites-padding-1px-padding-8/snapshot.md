## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,22] colon[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] ident[27,34] colon[34,35] function[35,39|35,38] ident[39,58] right-parenthesis[58,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="layer" name[1,6] block[11,61]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,60] block[14,60]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,26] name="padding" name[15,22] value[23,26]
        value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      declarations[1]: Declaration[27,59] name="padding" name[27,34] value[35,59]
        value: Function[35,59] name="env" name[35,38]
          value: Ident[39,58] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{padding:1px;padding:env(safe-area-inset-top)}}
```
