## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] ident[5,8] comma[8,9] delim[9,10] ident[10,15] delim[15,16] ident[16,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="one"
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,8] value="two"
    prelude[4]: Comma[8,9] value=","
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,15] value="three"
    prelude[7]: Delim[15,16] value="."
    prelude[8]: Ident[16,20] value="four"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
.one.two,
.three.four {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.one.two,.three.four{color:red}
```

## prints {"mode":"copy"}: code

```
.one.two,.three.four{color:red}
```
