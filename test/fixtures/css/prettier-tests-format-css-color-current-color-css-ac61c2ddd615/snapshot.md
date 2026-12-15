## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] ident[11,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] ident[23,29] whitespace[29,30] ident[30,42] semicolon[42,43] whitespace[43,48] ident[48,54] colon[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer whitespace[59,60] ident[60,66] whitespace[66,67] ident[67,79] semicolon[79,80] whitespace[80,81] right-curly-bracket[81,82] whitespace[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,82] block[5,82]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[11,42] name="border" name[11,17] value[19,42]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,29] value="dashed"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,42] value="currentColor"
    declarations[1]: Declaration[48,79] name="border" name[48,54] value[56,79]
      value[0]: Dimension[56,59] name="px" value=1 integer name[57,59] value[56,57]
      value[1]: Whitespace[59,60] value=" "
      value[2]: Ident[60,66] value="dashed"
      value[3]: Whitespace[66,67] value=" "
      value[4]: Ident[67,79] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
.foo {
  border: 1px dashed currentColor;
  border: 1px dashed currentcolor;
}

```

## prints {"mode":"minify"}: code

```
.foo{border:1px dashed}
```

## prints {"mode":"copy"}: code

```
.foo {
    border: 1px dashed currentColor;
    border: 1px dashed currentcolor;
}

```
