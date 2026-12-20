## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] ident[15,21] whitespace[21,22] ident[22,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,26] name="column-rule" name[3,14] value[15,26]
      value[0]: Ident[15,21] value="medium"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,26] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  column-rule: medium none;
}

```

## prints {"mode":"minify"}: code

```
.a{column-rule:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{column-rule:none}
```

## prints {"mode":"copy"}: code

```
.a{column-rule:medium none}
```
