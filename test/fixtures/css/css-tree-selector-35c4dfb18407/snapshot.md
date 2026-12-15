## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] delim[3,4] string[4,7|5,6] right-square-bracket[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude: SimpleBlock[0,8] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="|"
      value[2]: Delim[3,4] value="="
      value[3]: String[4,7] value="b" value[5,6]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
[a|="b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a|=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[a|="b"]{color:red}
```
