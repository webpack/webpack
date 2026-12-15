## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer delim[11,12] number[12,22]number whitespace[22,23] ident[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="font" name[2,6] value[7,24]
      value[0]: Dimension[7,11] name="px" value=14 integer name[9,11] value[7,9]
      value[1]: Delim[11,12] value="/"
      value[2]: Number[12,22] value=1.42857143 value[12,22]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,24] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 14px/1.42857143 x;
}

```

## prints {"mode":"minify"}: code

```
a{font:14px/1.42857143 x}
```

## prints {"mode":"copy"}: code

```
a{font:14px/1.42857143 x}
```
