## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] string[6,10|7,9] whitespace[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: String[6,10] value="{}" value[7,9]
    prelude[7]: Whitespace[10,11] value=" "
    prelude[8]: Delim[11,12] value="."
    prelude[9]: Ident[12,13] value="c"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b "{}" .c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b "{}" .c{color:red}
```

## prints {"mode":"copy"}: code

```
.a .b "{}" .c{color:red}
```
