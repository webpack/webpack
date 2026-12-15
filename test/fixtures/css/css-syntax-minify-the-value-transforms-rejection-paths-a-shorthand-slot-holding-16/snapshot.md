## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] whitespace[15,16] ident[16,21] whitespace[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="border" name[2,8] value[9,25]
      value[0]: Ident[9,15] value="medium"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,21] value="solid"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border: medium solid red;
}

```

## prints {"mode":"minify"}: code

```
a{border:solid red}
```

## prints {"mode":"copy"}: code

```
a{border:medium solid red}
```
