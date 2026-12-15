## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] whitespace[6,7] right-square-bracket[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude: SimpleBlock[0,8] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="|"
      value[2]: Whitespace[6,7] value=" "
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
[href|] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href|]{color:red}
```

## prints {"mode":"copy"}: code

```
[href| ]{color:red}
```
