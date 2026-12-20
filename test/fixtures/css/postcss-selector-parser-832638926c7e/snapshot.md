## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,8] delim[8,9] ident[9,13] delim[13,14] ident[14,18] right-square-bracket[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude: SimpleBlock[0,19] value="["
      value[0]: Ident[1,8] value="postcss"
      value[1]: Delim[8,9] value="|"
      value[2]: Ident[9,13] value="href"
      value[3]: Delim[13,14] value="="
      value[4]: Ident[14,18] value="test"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[postcss|href="test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[postcss|href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
[postcss|href=test]{color:red}
```
