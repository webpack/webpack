## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,19] comma[19,20] delim[20,21] ident[21,22] colon[22,23] ident[23,39] left-curly-bracket[39,40] ident[40,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] delim[44,45] ident[45,46] colon[46,47] ident[47,55] comma[55,56] delim[56,57] ident[57,58] colon[58,59] ident[59,67] left-curly-bracket[67,68] ident[68,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: QualifiedRule[0,44] block[39,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,19] value="-webkit-autofill"
    prelude[4]: Comma[19,20] value=","
    prelude[5]: Delim[20,21] value="."
    prelude[6]: Ident[21,22] value="b"
    prelude[7]: Colon[22,23] value=":"
    prelude[8]: Ident[23,39] value="-webkit-autofill"
    declarations: Declaration[40,43] name="x" name[40,41] value[42,43]
      value: Number[42,43] value=1 integer value[42,43]
  rules[1]: QualifiedRule[44,72] block[67,72]
    prelude[0]: Delim[44,45] value="."
    prelude[1]: Ident[45,46] value="a"
    prelude[2]: Colon[46,47] value=":"
    prelude[3]: Ident[47,55] value="autofill"
    prelude[4]: Comma[55,56] value=","
    prelude[5]: Delim[56,57] value="."
    prelude[6]: Ident[57,58] value="b"
    prelude[7]: Colon[58,59] value=":"
    prelude[8]: Ident[59,67] value="autofill"
    declarations: Declaration[68,71] name="x" name[68,69] value[70,71]
      value: Number[70,71] value=1 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
.a:-webkit-autofill,
.b:-webkit-autofill {
  x: 1;
}
.a:autofill,
.b:autofill {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:-webkit-autofill,.b:-webkit-autofill{x:1}.a:autofill,.b:autofill{x:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.a:-webkit-autofill,.b:-webkit-autofill{x:1}.a:autofill,.b:autofill{x:1}
```

## prints {"mode":"copy"}: code

```
.a:-webkit-autofill,.b:-webkit-autofill{x:1}.a:autofill,.b:autofill{x:1}
```
