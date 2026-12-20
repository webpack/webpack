## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] comment[19,32|21,30|19,21]/* semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="display" name[4,11] value[13,18]
      value: Ident[13,18] value="Block"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block /* comment */;
}

```

## prints {"mode":"minify"}: code

```
a{display:block}
```

## prints {"mode":"copy"}: code

```
a { display: Block /* comment */; }
```
