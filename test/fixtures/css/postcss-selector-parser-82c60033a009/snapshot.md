## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] right-square-bracket[5,6] left-square-bracket[6,7] ident[7,12] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,18] right-square-bracket[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: SimpleBlock[0,6] value="["
      value: Ident[1,5] value="href"
    prelude[1]: SimpleBlock[6,13] value="["
      value: Ident[7,12] value="class"
    prelude[2]: SimpleBlock[13,19] value="["
      value: Ident[14,18] value="name"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[href][class][name] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href][class][name]{color:red}
```

## prints {"mode":"copy"}: code

```
[href][class][name]{color:red}
```
