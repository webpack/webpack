## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,11] comma[11,12] delim[12,13] ident[13,14] colon[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[23,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,11] value="autofill"
    prelude[4]: Comma[11,12] value=","
    prelude[5]: Delim[12,13] value="."
    prelude[6]: Ident[13,14] value="a"
    prelude[7]: Colon[14,15] value=":"
    prelude[8]: Ident[15,23] value="autofill"
    declarations: Declaration[24,27] name="x" name[24,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
.b:autofill,
.a:autofill {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:autofill,.b:autofill{x:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.a:-webkit-autofill,.b:-webkit-autofill{x:1}.a:autofill,.b:autofill{x:1}
```

## prints {"mode":"copy"}: code

```
.b:autofill,.a:autofill{x:1}
```
