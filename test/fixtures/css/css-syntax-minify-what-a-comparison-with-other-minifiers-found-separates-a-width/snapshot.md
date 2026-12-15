## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="calc" name[8,12]
        value[0]: Number[13,14] value=2 integer value[13,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="-"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(2 - 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(2 - 1px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(2 - 1px)}
```
