## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] delim[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,19] right-curly-bracket[19,20] delim[20,21] ident[21,22] whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,20] block[8,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="q"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Delim[6,7] value="."
    prelude[7]: Ident[7,8] value="r"
    declarations: Declaration[9,19] name="color" name[9,14] value[15,19]
      value: Ident[15,19] value="blue"
  rules[1]: QualifiedRule[20,38] block[25,38]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,22] value="q"
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Delim[23,24] value="."
    prelude[4]: Ident[24,25] value="s"
    declarations: Declaration[26,37] name="color" name[26,31] value[32,37]
      value: Ident[32,37] value="green"
```

## prints {"mode":"beautify"}: code

```
.p,
.q .r {
  color: blue;
}
.q .s {
  color: green;
}

```

## prints {"mode":"minify"}: code

```
.p,.q .r{color:blue}.q .s{color:green}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.p,.q .r{color:blue}.q .s{color:green}
```

## prints {"mode":"copy"}: code

```
.p,.q .r{color:blue}.q .s{color:green}
```
