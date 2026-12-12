## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,15|9,13|13,15]number whitespace[15,16] dimension[16,21|16,19|19,21]number whitespace[21,22] number[22,23]integer right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="margin" name[2,8] value[9,23]
      value[0]: Dimension[9,15] name="px" value=0.5 name[13,15] value[9,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,21] name="px" value=1 name[19,21] value[16,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0.50px 1.0px 0;
}
```

## prints {"mode":"minify"}: code

```
a{margin:.5px 1px 0}
```

## prints {"mode":"copy"}: code

```
a{margin:0.50px 1.0px 0}
```
