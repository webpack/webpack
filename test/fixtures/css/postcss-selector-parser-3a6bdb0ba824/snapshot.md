## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,3] delim[3,4] ident[4,8] delim[8,9] string[9,11|10,10] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Ident[1,3] value="ns"
      value[1]: Delim[3,4] value="|"
      value[2]: Ident[4,8] value="href"
      value[3]: Delim[8,9] value="="
      value[4]: String[9,11] value[10,10]
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[ns|href=""] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[ns|href=""]{color:red}
```

## prints {"mode":"copy"}: code

```
[ns|href=""]{color:red}
```
