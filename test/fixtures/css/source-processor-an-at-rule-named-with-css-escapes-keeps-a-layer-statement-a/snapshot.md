## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] ident[17,20] right-parenthesis[20,21] left-curly-bracket[21,22] at-keyword[22,31|23,31] whitespace[31,32] ident[32,33] semicolon[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] ident[38,39] right-curly-bracket[39,40] at-keyword[40,49|41,49] whitespace[49,50] ident[50,51] semicolon[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="supports" name[1,9] block[21,53]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,21] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Ident[17,20] value="red"
    rules[0]: AtRule[22,33] name="layer" name[23,31]
      prelude[0]: Whitespace[31,32] value=" "
      prelude[1]: Ident[32,33] value="a"
    rules[1]: QualifiedRule[34,40] block[35,40]
      prelude: Ident[34,35] value="s"
      declarations: Declaration[36,39] name="p" name[36,37] value[38,39]
        value: Ident[38,39] value="v"
    rules[2]: AtRule[40,51] name="layer" name[41,49]
      prelude[0]: Whitespace[49,50] value=" "
      prelude[1]: Ident[50,51] value="a"
```

## prints {"mode":"beautify"}: code

```
@supports (color: red) {
  @\6c ayer a;
  s {
    p: v;
  }
  @\6c ayer a;
}

```

## prints {"mode":"minify"}: code

```
@supports(color:red){@layer a;s{p:v}@layer a}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@supports(color:red){@\6c ayer a;s{p:v}@\6c ayer a}
```

## prints {"mode":"copy"}: code

```
@supports (color:red){@\6c ayer a;s{p:v}@\6c ayer a;}
```
