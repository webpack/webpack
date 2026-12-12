## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,11] whitespace[11,12] right-square-bracket[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude: SimpleBlock[0,13] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,5] value="foo"
      value[2]: Whitespace[5,6] value=" "
      value[3]: Delim[6,7] value="|"
      value[4]: Whitespace[7,8] value=" "
      value[5]: Ident[8,11] value="bar"
      value[6]: Whitespace[11,12] value=" "
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo | bar] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[foo| bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[ foo | bar ]{color:red}
```
