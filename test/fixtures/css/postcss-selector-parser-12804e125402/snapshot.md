## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,4] delim[4,5] whitespace[5,6] ident[6,9] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Ident[1,4] value="foo"
      value[1]: Delim[4,5] value="|"
      value[2]: Whitespace[5,6] value=" "
      value[3]: Ident[6,9] value="bar"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo| bar] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[foo| bar]{color:red}
```

## prints {"mode":"copy"}: code

```
[foo| bar]{color:red}
```
