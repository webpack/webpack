## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] whitespace[20,21] ident[21,25] comma[25,26] whitespace[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="border-left" name[2,13] value[14,30]
      value[0]: Ident[14,20] value="medium"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,25] value="none"
      value[3]: Comma[25,26] value=","
      value[4]: Whitespace[26,27] value=" "
      value[5]: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-left:
    medium none,
    red;
}

```

## prints {"mode":"minify"}: code

```
a{border-left:medium none,red}
```

## prints {"mode":"copy"}: code

```
a{border-left:medium none, red}
```
