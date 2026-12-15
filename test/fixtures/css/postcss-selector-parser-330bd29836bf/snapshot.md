## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* delim[9,10] ident[10,13] whitespace[13,14] delim[14,15] whitespace[15,16] delim[16,17] ident[17,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[9,31]
  rules: QualifiedRule[9,31] block[20,31]
    prelude[0]: Delim[9,10] value="."
    prelude[1]: Ident[10,13] value="foo"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Delim[14,15] value=">"
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: Delim[16,17] value="."
    prelude[6]: Ident[17,20] value="bar"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
/* foo */
.foo > .bar {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo>.bar{color:red}
```

## prints {"mode":"copy"}: code

```
/* foo */.foo > .bar{color:red}
```
