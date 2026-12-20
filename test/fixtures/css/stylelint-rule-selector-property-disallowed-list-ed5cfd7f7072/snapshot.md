## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,10|8,9] right-square-bracket[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[12,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,11] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,10] value="#" value[8,9]
    prelude[2]: Whitespace[11,12] value=" "
    declarations: Declaration[14,24] name="color" name[14,19] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
a[href="#"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a[href="#"]{color:red}
```

## prints {"mode":"copy"}: code

```
a[href="#"] { color: red; }
```
