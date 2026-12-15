## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,27] whitespace[27,28] ident[28,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="border-color" name[2,14] value[15,40]
      value[0]: Ident[15,27] value="currentcolor"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,40] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: currentcolor currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:currentcolor}
```

## prints {"mode":"copy"}: code

```
a{border-color:currentcolor currentcolor}
```
