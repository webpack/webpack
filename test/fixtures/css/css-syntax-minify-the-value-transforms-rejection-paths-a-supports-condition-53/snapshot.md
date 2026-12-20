## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] colon[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] delim[18,19] ident[19,28] right-parenthesis[28,29] left-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="supports" name[1,9] block[29,43]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,29] value="("
      value[0]: Ident[11,14] value="--x"
      value[1]: Colon[14,15] value=":"
      value[2]: Whitespace[15,16] value=" "
      value[3]: Ident[16,17] value="a"
      value[4]: Whitespace[17,18] value=" "
      value[5]: Delim[18,19] value="!"
      value[6]: Ident[19,28] value="important"
    rules: QualifiedRule[30,42] block[31,42]
      prelude: Ident[30,31] value="a"
      declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
        value: Ident[38,41] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (--x: a !important) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(--x:a!important){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (--x: a !important){a{color:red}}
```
