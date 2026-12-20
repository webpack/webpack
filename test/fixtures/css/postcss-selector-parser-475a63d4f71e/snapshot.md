## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,9] delim[9,10] ident[10,13] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,9] value="foo"
      value[3]: Delim[9,10] value="="
      value[4]: Ident[10,13] value="bar"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[href=foo=bar] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=foo=bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[href=foo=bar]{color:red}
```
