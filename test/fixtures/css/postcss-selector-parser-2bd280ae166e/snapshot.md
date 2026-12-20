## tokenizes: tokens

```
colon[0,1] ident[1,7] delim[7,8] ident[8,11] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,7] value="global"
    prelude[2]: Delim[7,8] value="."
    prelude[3]: Ident[8,11] value="foo"
    prelude[4]: RightSquareBracket[11,12] value="]"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:global.foo] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:global.foo]{color:red}
```

## prints {"mode":"copy"}: code

```
:global.foo]{color:red}
```
