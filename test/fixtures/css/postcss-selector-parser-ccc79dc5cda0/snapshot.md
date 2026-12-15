## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,10] whitespace[10,11] ident[11,12] right-square-bracket[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,10] value="test"
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,12] value="s"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="test" s] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=test s]{color:red}
```

## prints {"mode":"copy"}: code

```
[href=test s]{color:red}
```
