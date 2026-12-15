## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] percentage[13,15|13,14]integer whitespace[15,16] delim[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="width" name[2,7] value[8,23]
      value: Function[8,23] name="calc" name[8,12]
        value[0]: Percentage[13,15] value=0 integer value[13,14]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Delim[16,17] value="-"
        value[3]: Whitespace[17,18] value=" "
        value[4]: Dimension[18,22] name="px" value=16 integer name[20,22] value[18,20]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(0% - 16px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(0% - 16px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(0% - 16px)}
```
