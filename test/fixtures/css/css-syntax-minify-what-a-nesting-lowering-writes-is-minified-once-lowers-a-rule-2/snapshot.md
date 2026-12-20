## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] delim[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[8,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="v"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="v"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Delim[6,7] value="."
    prelude[7]: Ident[7,8] value="w"
    declarations: Declaration[9,14] name="top" name[9,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
.v,
.v .w {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.v,.v .w{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.v,.v .w{top:0}
```

## prints {"mode":"copy"}: code

```
.v,.v .w{top:0}
```
