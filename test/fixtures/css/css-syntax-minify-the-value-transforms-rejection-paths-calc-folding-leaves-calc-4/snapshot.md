## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,16|9,14|14,16]number delim[16,17] number[17,21]number right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Dimension[9,16] name="px" value=1e+308 name[14,16] value[9,14]
        value[1]: Delim[16,17] value="*"
        value[2]: Number[17,21] value=10000000000 value[17,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1e308px * 1e10);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1e308px*1e10)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1e308px*1e10)}
```
