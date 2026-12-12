## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,15] whitespace[15,16] comma[16,17] whitespace[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,15] value="placeholder"
    prelude[5]: Whitespace[15,16] value=" "
    prelude[6]: Comma[16,17] value=","
    prelude[7]: Whitespace[17,18] value=" "
    prelude[8]: Delim[18,19] value="."
    prelude[9]: Ident[19,20] value="b"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
.a::placeholder , .b {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
.a::placeholder,.b{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
.a::-webkit-input-placeholder{color:red}.a::placeholder,.b{color:red}
```

## prints {"mode":"copy"}: code

```
.a::placeholder , .b{color:red}
```
