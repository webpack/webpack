## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,26] whitespace[26,27] ident[27,33] whitespace[33,34] ident[34,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="border-left" name[2,13] value[14,38]
      value[0]: Ident[14,26] value="currentcolor"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,33] value="medium"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Ident[34,38] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  border-left: currentcolor medium none;
}

```

## prints {"mode":"minify"}: code

```
a{border-left:none}
```

## prints {"mode":"copy"}: code

```
a{border-left:currentcolor medium none}
```
