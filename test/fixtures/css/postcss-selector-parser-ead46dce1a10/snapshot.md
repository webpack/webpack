## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] right-square-bracket[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude: SimpleBlock[0,4] value="["
      value[0]: Delim[1,2] value="|"
      value[1]: Delim[2,3] value="*"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
[|*] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[|*]{color:red}
```

## prints {"mode":"copy"}: code

```
[|*]{color:red}
```
