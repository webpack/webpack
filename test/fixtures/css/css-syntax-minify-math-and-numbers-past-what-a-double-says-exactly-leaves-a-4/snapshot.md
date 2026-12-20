## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer delim[14,15] dimension[15,22|15,20|20,22]number delim[22,23] number[23,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="width" name[2,7] value[8,25]
      value: Function[8,25] name="calc" name[8,12]
        value[0]: Number[13,14] value=2 integer value[13,14]
        value[1]: Delim[14,15] value="*"
        value[2]: Dimension[15,22] name="px" value=1e+308 name[20,22] value[15,20]
        value[3]: Delim[22,23] value="*"
        value[4]: Number[23,24] value=2 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(2 * 1e308px * 2);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(2*1e308px*2)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(2*1e308px*2)}
```
