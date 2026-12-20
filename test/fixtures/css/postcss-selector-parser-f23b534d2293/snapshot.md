## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] delim[3,4] delim[4,5] ident[5,8] whitespace[8,11] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Delim[3,4] value="*"
      value[2]: Delim[4,5] value="|"
      value[3]: Ident[5,8] value="bar"
      value[4]: Whitespace[8,11] value="   "
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|bar] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*|bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[  *|bar   ]{color:red}
```
