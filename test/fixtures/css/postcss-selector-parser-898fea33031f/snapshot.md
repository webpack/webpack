## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] whitespace[6,7] comment[7,18|9,16|7,9]/* whitespace[18,19] right-square-bracket[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude: SimpleBlock[0,20] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Whitespace[6,7] value=" "
      value[3]: Whitespace[18,19] value=" "
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
[href= /* value */ ] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=]{color:red}
```

## prints {"mode":"copy"}: code

```
[href= /* value */ ]{color:red}
```
