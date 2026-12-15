## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,8] right-curly-bracket[8,9] delim[9,10] delim[10,11] left-curly-bracket[11,12] delim[12,13] ident[13,18] right-curly-bracket[18,19] right-square-bracket[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude: SimpleBlock[0,20] value="["
      value[0]: Delim[1,2] value="#"
      value[1]: SimpleBlock[2,9] value="{"
        value[0]: Delim[3,4] value="$"
        value[1]: Ident[4,8] value="attr"
      value[2]: Delim[9,10] value="="
      value[3]: Delim[10,11] value="#"
      value[4]: SimpleBlock[11,19] value="{"
        value[0]: Delim[12,13] value="$"
        value[1]: Ident[13,18] value="value"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
[#{$attr}=#{$value}] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[#{$attr}=#{$value}]{color:red}
```

## prints {"mode":"copy"}: code

```
[#{$attr}=#{$value}]{color:red}
```
