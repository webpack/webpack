## tokenizes: tokens

```
delim[0,1] ident[1,2] left-square-bracket[2,3] ident[3,4] delim[4,5] string[5,8|6,7] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[10,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: SimpleBlock[2,9] value="["
      value[0]: Ident[3,4] value="x"
      value[1]: Delim[4,5] value="="
      value[2]: String[5,8] value="<" value[6,7]
    prelude[3]: Whitespace[9,10] value=" "
    declarations: Declaration[12,23] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
.a[x="<"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a[x="<"]{color:red}
```

## prints {"mode":"copy"}: code

```
.a[x='<'] { color: red }
```
