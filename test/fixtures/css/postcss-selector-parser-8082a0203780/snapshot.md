## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] ident[3,7] delim[7,8] string[8,10|9,9] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Delim[2,3] value="|"
      value[2]: Ident[3,7] value="href"
      value[3]: Delim[7,8] value="="
      value[4]: String[8,10] value[9,9]
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|href=""] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*|href=""]{color:red}
```

## prints {"mode":"copy"}: code

```
[*|href='']{color:red}
```
