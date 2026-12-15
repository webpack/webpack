## tokenizes: tokens

```
delim[0,1] colon[1,2] ident[2,8] colon[8,9] colon[9,10] ident[10,16] comma[16,17] whitespace[17,18] ident[18,19] colon[19,20] ident[20,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="target"
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Ident[10,16] value="before"
    prelude[6]: Comma[16,17] value=","
    prelude[7]: Whitespace[17,18] value=" "
    prelude[8]: Ident[18,19] value="a"
    prelude[9]: Colon[19,20] value=":"
    prelude[10]: Ident[20,25] value="after"
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
*:target::before,
a:after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:target:before,a:after{color:red}
```

## prints {"mode":"copy"}: code

```
*:target::before, a:after{color:red}
```
