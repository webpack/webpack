## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] whitespace[13,14] ident[14,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="border" name[2,8] value[9,20]
      value[0]: Ident[9,13] value="none"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,20] value="medium"
```

## prints {"mode":"beautify"}: code

```
a {
  border: none medium;
}

```

## prints {"mode":"minify"}: code

```
a{border:none}
```

## prints {"mode":"copy"}: code

```
a{border:none medium}
```
