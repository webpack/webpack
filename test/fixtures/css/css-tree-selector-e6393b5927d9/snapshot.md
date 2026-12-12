## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,4] whitespace[4,6] delim[6,7] whitespace[7,9] string[9,12|10,11] whitespace[12,14] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude: SimpleBlock[0,15] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,4] value="a"
      value[2]: Whitespace[4,6] value="  "
      value[3]: Delim[6,7] value="="
      value[4]: Whitespace[7,9] value="  "
      value[5]: String[9,12] value="b" value[10,11]
      value[6]: Whitespace[12,14] value="  "
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
[a = 'b'] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[a=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[  a  =  'b'  ]{color:red}
```
