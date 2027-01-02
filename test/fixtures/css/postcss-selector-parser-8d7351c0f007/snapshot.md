## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,10] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Ident[1,4] value="foo"
      value[1]: Whitespace[4,5] value=" "
      value[2]: Delim[5,6] value="|"
      value[3]: Whitespace[6,7] value=" "
      value[4]: Delim[7,8] value="="
      value[5]: Ident[8,10] value="en"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo | =en] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[foo | =en]{color:red}
```

## prints {"mode":"copy"}: code

```
[foo | =en]{color:red}
```
