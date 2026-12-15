## tokenizes: tokens

```
left-square-bracket[0,1] colon[1,2] ident[2,8] delim[8,9] ident[9,12] right-square-bracket[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,15] block[13,15]
    prelude: SimpleBlock[0,13] value="["
      value[0]: Colon[1,2] value=":"
      value[1]: Ident[2,8] value="--test"
      value[2]: Delim[8,9] value="="
      value[3]: Ident[9,12] value="foo"
  rules[1]: QualifiedRule[15,26] block[15,26]
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
[:--test=foo] {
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
[:--test=foo]{}{color:red}
```
