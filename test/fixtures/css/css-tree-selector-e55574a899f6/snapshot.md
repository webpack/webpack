## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,4] whitespace[4,6] delim[6,7] whitespace[7,9] string[9,12|10,11] whitespace[12,14] ident[14,15] whitespace[15,17] right-square-bracket[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude: SimpleBlock[0,18] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,4] value="a"
      value[2]: Whitespace[4,6] value="  "
      value[3]: Delim[6,7] value="="
      value[4]: Whitespace[7,9] value="  "
      value[5]: String[9,12] value="b" value[10,11]
      value[6]: Whitespace[12,14] value="  "
      value[7]: Ident[14,15] value="i"
      value[8]: Whitespace[15,17] value="  "
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
[a = 'b' i] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[a=b i]{color:red}
```

## prints {"mode":"copy"}: code

```
[  a  =  'b'  i  ]{color:red}
```
