## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] whitespace[22,23] ident[23,28] whitespace[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="text-decoration" name[2,17] value[18,32]
      value[0]: Ident[18,22] value="none"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,28] value="solid"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: none solid red;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:red}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:none solid red}
```
