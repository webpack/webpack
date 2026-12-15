## tokenizes: tokens

```
delim[0,1] delim[1,2] left-curly-bracket[2,3] ident[3,6] right-curly-bracket[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Delim[1,2] value="#"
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
.# {
  foo;
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.#{foo}{color:red}
```

## prints {"mode":"copy"}: code

```
.#{foo}{color:red}
```
