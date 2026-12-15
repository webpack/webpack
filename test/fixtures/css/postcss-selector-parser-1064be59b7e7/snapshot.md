## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,13|4,12] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Ident[1,2] value="x"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,13] value="ab" value[4,12]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[x="\000061b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[x="\000061b"]{color:red}
```

## prints {"mode":"copy"}: code

```
[x="\000061b"]{color:red}
```
