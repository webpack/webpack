## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] whitespace[15,16] ident[16,20] whitespace[20,21] ident[21,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="border" name[2,8] value[9,33]
      value[0]: Ident[9,15] value="medium"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,20] value="none"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,33] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  border: medium none currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{border:none}
```

## prints {"mode":"copy"}: code

```
a{border:medium none currentcolor}
```
