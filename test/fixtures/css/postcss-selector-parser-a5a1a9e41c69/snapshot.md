## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,6] whitespace[6,8] delim[8,9] whitespace[9,11] ident[11,14] whitespace[14,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude: SimpleBlock[0,17] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,6] value="foo"
      value[2]: Whitespace[6,8] value="  "
      value[3]: Delim[8,9] value="|"
      value[4]: Whitespace[9,11] value="  "
      value[5]: Ident[11,14] value="bar"
      value[6]: Whitespace[14,16] value="  "
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo | bar] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[foo| bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[  foo  |  bar  ]{color:red}
```
