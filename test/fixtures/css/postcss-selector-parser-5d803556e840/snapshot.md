## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] string[7,28|8,27] right-square-bracket[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[29,40]
    prelude: SimpleBlock[0,29] value="["
      value[0]: Ident[1,6] value="title"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,28] value="Something \"weird\"" value[8,27]
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
[title="Something \"weird\""] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[title='Something "weird"']{color:red}
```

## prints {"mode":"copy"}: code

```
[title="Something \"weird\""]{color:red}
```
