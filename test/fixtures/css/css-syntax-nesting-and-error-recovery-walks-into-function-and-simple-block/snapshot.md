## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] semicolon[19,20] ident[20,24] colon[24,25] left-square-bracket[25,26] ident[26,27] right-square-bracket[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="width" name[2,7] value[8,19]
      value: Function[8,19] name="calc" name[8,12]
        value[0]: Number[13,14] value=1 integer value[13,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="+"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,18] value=2 integer value[17,18]
    declarations[1]: Declaration[20,32] name="grid" name[20,24] value[25,32]
      value[0]: SimpleBlock[25,28] value="["
        value: Ident[26,27] value="x"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Dimension[29,32] name="px" value=3 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1 + 2);
  grid: [x] 3px;
}

```

## prints {"mode":"minify"}: code

```
a{grid:[x]3px;width:3}
```

## prints {"visit":true}: visits

```
QualifiedRule[0,33] Ident[0,1] /Ident Declaration(width)[2,19] Function(calc)[8,19] Number[13,14] /Number Whitespace[14,15] /Whitespace Delim[15,16] /Delim Whitespace[16,17] /Whitespace Number[17,18] /Number /Function /Declaration Declaration(grid)[20,32] SimpleBlock[25,28] Ident[26,27] /Ident /SimpleBlock Whitespace[28,29] /Whitespace Dimension(px)[29,32] /Dimension /Declaration /QualifiedRule
```

## prints {"mode":"copy"}: code

```
a{width:calc(1 + 2);grid:[x] 3px}
```
