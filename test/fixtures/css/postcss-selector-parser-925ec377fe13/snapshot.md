## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] ident[2,6] right-curly-bracket[6,7] colon[7,8] function[8,18|8,17] ident[18,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,7] block[1,7]
    prelude: Delim[0,1] value="$"
  rules[1]: QualifiedRule[7,33] block[22,33]
    prelude[0]: Colon[7,8] value=":"
    prelude[1]: Function[8,22] name="nth-child" name[8,17]
      value: Ident[18,21] value="odd"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## parses: errors

```
warning[6,7]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
$ {
  Step;
}
:nth-child(odd) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
${Step}:nth-child(odd){color:red}
```

## prints {"mode":"copy"}: code

```
${Step}:nth-child(odd){color:red}
```
