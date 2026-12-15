## tokenizes: tokens

```
left-square-bracket[0,1] string[1,6|2,5] delim[6,7] ident[7,10] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: String[1,6] value="foo" value[2,5]
      value[1]: Delim[6,7] value="="
      value[2]: Ident[7,10] value="bar"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
["foo"=bar] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
["foo"=bar]{color:red}
```

## prints {"mode":"copy"}: code

```
["foo"=bar]{color:red}
```
