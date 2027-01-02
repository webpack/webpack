## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] whitespace[5,6] delim[6,7] ident[7,10] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Ident[1,5] value="foo"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Delim[6,7] value="|"
      value[3]: Ident[7,10] value="bar"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[f\oo|bar] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[f\oo |bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[f\oo |bar]{color:red}
```
