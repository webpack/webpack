## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] at-keyword[8,14|9,14] colon[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] at-keyword[28,34|29,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,37] block[6,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    prelude[2]: Whitespace[5,6] value=" "
    rules: AtRule[8,19] name="color" name[9,14]
      prelude[0]: Colon[14,15] value=":"
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Ident[16,19] value="red"
    declarations: Declaration[21,34] name="color" name[21,26] value[28,34]
      value: AtKeyword[28,34] value="color" name[29,34]
```

## prints {"mode":"beautify"}: code

```
.test {
  @color : red;
  color: @color;
}

```

## prints {"mode":"minify"}: code

```
.test{@color: red;color:@color}
```

## prints {"mode":"copy"}: code

```
.test { @color: red; color: @color; }

```
