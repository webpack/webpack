## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,4] delim[4,5] ident[5,8] right-square-bracket[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,11] block[9,11]
    prelude: SimpleBlock[0,9] value="["
      value[0]: Ident[1,4] value="foo"
      value[1]: Delim[4,5] value="*"
      value[2]: Ident[5,8] value="bar"
  rules[1]: QualifiedRule[11,22] block[11,22]
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo*bar] {
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
{color:red}
```

## prints {"mode":"copy"}: code

```
[foo*bar]{}{color:red}
```
