## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] delim[2,3] ident[3,7] whitespace[7,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude: SimpleBlock[0,9] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Delim[2,3] value="|"
      value[2]: Ident[3,7] value="href"
      value[3]: Whitespace[7,8] value=" "
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
[|href] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[|href]{color:red}
```

## prints {"mode":"copy"}: code

```
[ |href ]{color:red}
```
