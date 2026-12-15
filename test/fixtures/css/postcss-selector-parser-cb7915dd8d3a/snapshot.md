## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] delim[15,16] ident[16,26] right-square-bracket[26,27] left-square-bracket[27,28] ident[28,42] delim[42,43] ident[43,55] right-square-bracket[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[56,67]
    prelude[0]: SimpleBlock[0,27] value="["
      value[0]: Ident[1,15] value="data-weird-foo"
      value[1]: Delim[15,16] value="="
      value[2]: Ident[16,26] value="foo=weird"
    prelude[1]: SimpleBlock[27,56] value="["
      value[0]: Ident[28,42] value="data-weird-bar"
      value[1]: Delim[42,43] value="="
      value[2]: Ident[43,55] value="bar=weird"
    declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
      value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-foo=foo\=weird][data-weird-bar=bar\3d weird] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-foo=foo\=weird][data-weird-bar=bar\3dweird]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-foo=foo\=weird][data-weird-bar=bar\3d weird]{color:red}
```
