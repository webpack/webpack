## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] right-square-bracket[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude: SimpleBlock[0,5] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Delim[2,3] value="*"
      value[2]: Whitespace[3,4] value=" "
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
[*] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*]{color:red}
```

## prints {"mode":"copy"}: code

```
[ * ]{color:red}
```
