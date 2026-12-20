## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] string[7,9|8,8] whitespace[9,10] ident[10,11] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="~"
      value[2]: Delim[6,7] value="="
      value[3]: String[7,9] value[8,8]
      value[4]: Whitespace[9,10] value=" "
      value[5]: Ident[10,11] value="i"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[href~="" i] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href~="" i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href~='' i]{color:red}
```
