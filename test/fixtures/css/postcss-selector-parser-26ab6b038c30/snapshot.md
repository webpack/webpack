## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] delim[15,16] string[16,27|17,26] right-square-bracket[27,28] left-square-bracket[28,29] ident[29,43] delim[43,44] string[44,55|45,54] right-square-bracket[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[56,67]
    prelude[0]: SimpleBlock[0,28] value="["
      value[0]: Ident[1,15] value="data-weird-foo"
      value[1]: Delim[15,16] value="="
      value[2]: String[16,27] value="foo=weird" value[17,26]
    prelude[1]: SimpleBlock[28,56] value="["
      value[0]: Ident[29,43] value="data-weird-bar"
      value[1]: Delim[43,44] value="="
      value[2]: String[44,55] value="bar=weird" value[45,54]
    declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
      value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-foo="foo=weird"][data-weird-bar="bar=weird"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-foo="foo=weird"][data-weird-bar="bar=weird"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-foo="foo=weird"][data-weird-bar="bar=weird"]{color:red}
```
