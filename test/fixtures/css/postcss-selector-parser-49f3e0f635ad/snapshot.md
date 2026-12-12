## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] delim[8,9] delim[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,3] value="a"
      value[2]: Whitespace[3,4] value=" "
      value[3]: Delim[4,5] value="|"
      value[4]: Whitespace[5,6] value=" "
      value[5]: Ident[6,7] value="b"
      value[6]: Whitespace[7,8] value=" "
      value[7]: Delim[8,9] value="|"
      value[8]: Delim[9,10] value="="
      value[9]: Whitespace[10,11] value=" "
      value[10]: Ident[11,12] value="c"
      value[11]: Whitespace[12,13] value=" "
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[a | b |= c] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[a| b|=c]{color:red}
```

## prints {"mode":"copy"}: code

```
[ a | b |= c ]{color:red}
```
