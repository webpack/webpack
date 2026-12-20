## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,15] right-curly-bracket[15,16] whitespace[16,17] delim[17,18] ident[18,19] colon[19,20] colon[20,21] ident[21,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] ident[39,43] right-curly-bracket[43,44] whitespace[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,55] colon[55,56] ident[56,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,16] block[2,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,15] name="display" name[3,10] value[11,15]
      value: Ident[11,15] value="none"
  rules[1]: QualifiedRule[17,44] block[30,44]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="a"
    prelude[2]: Colon[19,20] value=":"
    prelude[3]: Colon[20,21] value=":"
    prelude[4]: Ident[21,30] value="-ms-clear"
    declarations: Declaration[31,43] name="display" name[31,38] value[39,43]
      value: Ident[39,43] value="none"
  rules[2]: QualifiedRule[45,61] block[47,61]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,47] value="c"
    declarations: Declaration[48,60] name="display" name[48,55] value[56,60]
      value: Ident[56,60] value="none"
```

## prints {"mode":"beautify"}: code

```
.b {
  display: none;
}
.a::-ms-clear {
  display: none;
}
.c {
  display: none;
}

```

## prints {"mode":"minify"}: code

```
.b{display:none}.a::-ms-clear{display:none}.c{display:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"],"vendorPrefixes":false}}: code

```
.b,.c{display:none}
```

## prints {"mode":"copy"}: code

```
.b{display:none}
.a::-ms-clear{display:none}
.c{display:none}
```
