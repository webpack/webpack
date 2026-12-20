## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,18] whitespace[18,19] ident[19,22] whitespace[22,23] ident[23,26] whitespace[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="border-color" name[2,14] value[15,30]
      value[0]: Ident[15,18] value="red"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,22] value="red"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,26] value="red"
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: red red red red;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:red}
```

## prints {"mode":"copy"}: code

```
a{border-color:red red red red}
```
