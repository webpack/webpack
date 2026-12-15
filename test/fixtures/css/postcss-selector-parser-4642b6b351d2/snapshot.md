## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] whitespace[12,13] ident[13,14] whitespace[14,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude: SimpleBlock[0,17] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="test" value[7,11]
      value[3]: Whitespace[12,13] value=" "
      value[4]: Ident[13,14] value="i"
      value[5]: Whitespace[14,16] value="  "
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="test" i] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=test i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href="test" i  ]{color:red}
```
