## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,22|11,21] hash[22,26|23,26] comma[26,27] whitespace[27,28] hash[28,32|29,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="light-dark" name[11,21]
        value[0]: Hash[22,26] value="777" name[23,26]
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Hash[28,32] value="000" name[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(#777, #000);
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(#777,#000)}
```

## prints {"mode":"copy"}: code

```
a { color: light-dark(#777, #000); }
```
