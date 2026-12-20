## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] ident[2,6] right-curly-bracket[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,7] block[1,7]
    prelude: Delim[0,1] value="$"
  rules[1]: QualifiedRule[7,18] block[7,18]
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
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
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
${Step}{color:red}
```

## prints {"mode":"copy"}: code

```
${Step}{color:red}
```
