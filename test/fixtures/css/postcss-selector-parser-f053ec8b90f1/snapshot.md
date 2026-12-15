## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,9] delim[9,10] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Ident[1,5] value="name"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,9] value="foo"
      value[3]: Delim[9,10] value="$"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[name=foo$] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[name=foo$]{color:red}
```

## prints {"mode":"copy"}: code

```
[name=foo$]{color:red}
```
