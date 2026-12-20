## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,11|7,10] whitespace[11,12] ident[12,13] comment[13,17|15,15|13,15]/* right-square-bracket[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude: SimpleBlock[0,18] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,11] value="foo" value[7,10]
      value[3]: Whitespace[11,12] value=" "
      value[4]: Ident[12,13] value="i"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="foo" i/**/] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=foo i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href="foo" i/**/]{color:red}
```
