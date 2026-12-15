## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,16] whitespace[16,17] ident[17,21] whitespace[21,22] ident[22,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="outline" name[2,9] value[10,34]
      value[0]: Ident[10,16] value="medium"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,21] value="none"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,34] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  outline: medium none currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{outline:currentcolor}
```

## prints {"mode":"copy"}: code

```
a{outline:medium none currentcolor}
```
