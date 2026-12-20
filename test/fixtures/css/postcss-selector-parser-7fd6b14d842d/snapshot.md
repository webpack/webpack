## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,6] delim[6,7] ident[7,10] whitespace[10,13] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,6] value="foo"
      value[2]: Delim[6,7] value="|"
      value[3]: Ident[7,10] value="bar"
      value[4]: Whitespace[10,13] value="   "
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo|bar] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[foo|bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[  foo|bar   ]{color:red}
```
