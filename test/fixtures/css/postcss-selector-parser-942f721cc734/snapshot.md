## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,11] whitespace[11,12] delim[12,13] whitespace[13,14] string[14,16|15,15] whitespace[16,17] right-square-bracket[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude: SimpleBlock[0,18] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,4] value="ns"
      value[2]: Whitespace[4,5] value=" "
      value[3]: Delim[5,6] value="|"
      value[4]: Whitespace[6,7] value=" "
      value[5]: Ident[7,11] value="href"
      value[6]: Whitespace[11,12] value=" "
      value[7]: Delim[12,13] value="="
      value[8]: Whitespace[13,14] value=" "
      value[9]: String[14,16] value[15,15]
      value[10]: Whitespace[16,17] value=" "
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
[ns | href = ""] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[ns| href=""]{color:red}
```

## prints {"mode":"copy"}: code

```
[ ns | href = "" ]{color:red}
```
