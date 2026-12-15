## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,8] delim[8,9] ident[9,13] delim[13,14] whitespace[14,16] ident[16,20] whitespace[20,22] right-square-bracket[22,23] whitespace[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: SimpleBlock[0,23] value="["
      value[0]: Ident[1,8] value="postcss"
      value[1]: Delim[8,9] value="|"
      value[2]: Ident[9,13] value="href"
      value[3]: Delim[13,14] value="="
      value[4]: Whitespace[14,16] value="  "
      value[5]: Ident[16,20] value="test"
      value[6]: Whitespace[20,22] value="  "
    prelude[1]: Whitespace[23,24] value=" "
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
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
[postcss|href=  test  ] {color:red}
```
