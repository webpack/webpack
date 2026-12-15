## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,11|7,10] whitespace[11,12] ident[12,13] comment[13,17|15,15|13,15]/* whitespace[17,18] right-square-bracket[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude: SimpleBlock[0,19] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,11] value="foo" value[7,10]
      value[3]: Whitespace[11,12] value=" "
      value[4]: Ident[12,13] value="i"
      value[5]: Whitespace[17,18] value=" "
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="foo" i/**/ ] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=foo i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href="foo" i/**/ ]{color:red}
```
