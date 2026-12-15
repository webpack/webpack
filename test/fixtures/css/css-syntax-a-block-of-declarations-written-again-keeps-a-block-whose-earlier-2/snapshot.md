## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,13] left-curly-bracket[13,14] ident[14,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] whitespace[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] ident[39,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,27] block[13,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,13] value="-ms-clear"
    declarations: Declaration[14,26] name="display" name[14,21] value[22,26]
      value: Ident[22,26] value="none"
  rules[1]: QualifiedRule[28,44] block[30,44]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="b"
    declarations: Declaration[31,43] name="display" name[31,38] value[39,43]
      value: Ident[39,43] value="none"
```

## prints {"mode":"beautify"}: code

```
.a::-ms-clear {
  display: none;
}
.b {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
.a::-ms-clear{display:none}.b{display:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"],"vendorPrefixes":false}}: code

```
.b{display:none}
```

## prints {"mode":"copy"}: code

```
.a::-ms-clear{display:none}
.b{display:none}
```
