## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,8|7,7] whitespace[8,9] ident[9,10] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: SimpleBlock[0,11] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,8] value[7,7]
      value[3]: Whitespace[8,9] value=" "
      value[4]: Ident[9,10] value="i"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="" i] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href="" i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href='' i]{color:red}
```
