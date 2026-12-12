## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] whitespace[2,3] ident[3,7] right-square-bracket[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude: SimpleBlock[0,8] value="["
      value[0]: Delim[1,2] value="|"
      value[1]: Whitespace[2,3] value=" "
      value[2]: Ident[3,7] value="href"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
[| href] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[| href]{color:red}
```

## prints {"mode":"copy"}: code

```
[| href]{color:red}
```
