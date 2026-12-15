## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="width" name[2,7] value[8,24]
      value: Function[8,24] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="+"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Dimension[19,23] name="px" value=15 integer name[21,23] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1px + 15px);
}

```

## prints {"mode":"minify"}: code

```
a{width:16px}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{width:1pc}
```

## prints {"mode":"minify","convertLengthUnits":false}: code

```
a{width:16px}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1px + 15px)}
```
