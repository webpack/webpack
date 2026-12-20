## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] ident[14,20] whitespace[20,21] ident[21,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer delim[32,33] number[33,34]integer whitespace[34,35] string[35,58|36,57] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="font" name[2,6] value[7,58]
      value[0]: Ident[7,13] value="normal"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,20] value="normal"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,27] value="normal"
      value[5]: Whitespace[27,28] value=" "
      value[6]: Dimension[28,32] name="px" value=24 integer name[30,32] value[28,30]
      value[7]: Delim[32,33] value="/"
      value[8]: Number[33,34] value=1 integer value[33,34]
      value[9]: Whitespace[34,35] value=" "
      value[10]: String[35,58] value="Material Design Icons" value[36,57]
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal normal 24px/1 "Material Design Icons";
}

```

## prints {"mode":"minify"}: code

```
a{font:24px/1 Material Design Icons}
```

## prints {"mode":"copy"}: code

```
a{font:normal normal normal 24px/1 "Material Design Icons"}
```
