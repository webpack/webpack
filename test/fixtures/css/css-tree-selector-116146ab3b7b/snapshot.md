## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] right-square-bracket[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: SimpleBlock[0,4] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="|"
    prelude[1]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[7,18] block[7,18]
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
[a|] {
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
[a|] {}{color:red}
```
