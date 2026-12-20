## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,8] right-curly-bracket[8,9] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Delim[1,2] value="#"
      value[1]: SimpleBlock[2,9] value="{"
        value[0]: Delim[3,4] value="$"
        value[1]: Ident[4,8] value="attr"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[#{$attr}] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[#{$attr}]{color:red}
```

## prints {"mode":"copy"}: code

```
[#{$attr}]{color:red}
```
