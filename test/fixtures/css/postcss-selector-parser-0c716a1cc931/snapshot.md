## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,10] whitespace[10,11] ident[11,12] whitespace[12,13] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,10] value="test"
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,12] value="i"
      value[5]: Whitespace[12,13] value=" "
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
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
[href=test i ]{color:red}
```
