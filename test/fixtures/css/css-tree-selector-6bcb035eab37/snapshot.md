## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,4] delim[4,5] ident[5,6] whitespace[6,8] delim[8,9] delim[9,10] whitespace[10,12] string[12,15|13,14] whitespace[15,17] right-square-bracket[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude: SimpleBlock[0,18] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,4] value="a"
      value[2]: Delim[4,5] value="|"
      value[3]: Ident[5,6] value="b"
      value[4]: Whitespace[6,8] value="  "
      value[5]: Delim[8,9] value="|"
      value[6]: Delim[9,10] value="="
      value[7]: Whitespace[10,12] value="  "
      value[8]: String[12,15] value="c" value[13,14]
      value[9]: Whitespace[15,17] value="  "
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
[a|b |= 'c'] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[a|b|=c]{color:red}
```

## prints {"mode":"copy"}: code

```
[  a|b  |=  'c'  ]{color:red}
```
