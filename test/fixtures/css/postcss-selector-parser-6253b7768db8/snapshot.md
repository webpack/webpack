## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,5] left-square-bracket[5,6] ident[6,10] delim[10,11] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,5] value="\n  "
    prelude[3]: SimpleBlock[5,12] value="["
      value[0]: Ident[6,10] value="href"
      value[1]: Delim[10,11] value="$"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a,
[href$] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,[href$]{color:red}
```

## prints {"mode":"copy"}: code

```
a,
  [href$]{color:red}
```
