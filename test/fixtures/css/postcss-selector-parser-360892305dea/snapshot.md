## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,7] whitespace[7,10] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,7] value="href"
      value[2]: Whitespace[7,10] value="   "
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href]{color:red}
```

## prints {"mode":"copy"}: code

```
[  href   ]{color:red}
```
