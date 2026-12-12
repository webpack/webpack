## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,4] whitespace[4,6] delim[6,7] delim[7,8] whitespace[8,10] string[10,13|11,12] whitespace[13,15] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: SimpleBlock[0,16] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,4] value="a"
      value[2]: Whitespace[4,6] value="  "
      value[3]: Delim[6,7] value="|"
      value[4]: Delim[7,8] value="="
      value[5]: Whitespace[8,10] value="  "
      value[6]: String[10,13] value="b" value[11,12]
      value[7]: Whitespace[13,15] value="  "
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[a |= 'b'] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[a|=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[  a  |=  'b'  ]{color:red}
```
