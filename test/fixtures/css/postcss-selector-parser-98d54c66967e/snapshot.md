## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] left-curly-bracket[7,8] delim[8,9] ident[9,15] right-curly-bracket[15,16] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude: SimpleBlock[0,17] value="["
      value[0]: Ident[1,5] value="lang"
      value[1]: Delim[5,6] value="="
      value[2]: Delim[6,7] value="#"
      value[3]: SimpleBlock[7,16] value="{"
        value[0]: Delim[8,9] value="$"
        value[1]: Ident[9,15] value="locale"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
[lang=#{$locale}] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[lang=#{$locale}]{color:red}
```

## prints {"mode":"copy"}: code

```
[lang=#{$locale}]{color:red}
```
