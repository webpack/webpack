## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,8] delim[8,9] ident[9,13] whitespace[13,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: SimpleBlock[0,15] value="["
      value[0]: Ident[1,8] value="postcss"
      value[1]: Delim[8,9] value="|"
      value[2]: Ident[9,13] value="href"
      value[3]: Whitespace[13,14] value=" "
    prelude[1]: Whitespace[15,16] value=" "
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[postcss|href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[postcss|href]{color:red}
```

## prints {"mode":"copy"}: code

```
[postcss|href ] {color:red}
```
