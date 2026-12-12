## tokenizes: tokens

```
whitespace[0,2] left-square-bracket[2,3] ident[3,7] right-square-bracket[7,8] whitespace[8,11] comma[11,12] whitespace[12,14] left-square-bracket[14,15] ident[15,20] right-square-bracket[20,21] whitespace[21,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[2,35] block[24,35]
    prelude[0]: SimpleBlock[2,8] value="["
      value: Ident[3,7] value="href"
    prelude[1]: Whitespace[8,11] value="   "
    prelude[2]: Comma[11,12] value=","
    prelude[3]: Whitespace[12,14] value="  "
    prelude[4]: SimpleBlock[14,21] value="["
      value: Ident[15,20] value="class"
    prelude[5]: Whitespace[21,24] value="   "
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
[href] , [class] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[class],[href]{color:red}
```

## prints {"mode":"copy"}: code

```
  [href]   ,  [class]   {color:red}
```
