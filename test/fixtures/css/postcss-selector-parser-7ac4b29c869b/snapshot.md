## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,8] whitespace[8,9] comment[9,24|11,22|9,11]/* whitespace[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,26] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,8] value="bar"
      value[2]: Whitespace[8,9] value=" "
      value[3]: Whitespace[24,25] value=" "
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.bar /* comment 3 */) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.bar{color:red}
```

## prints {"mode":"copy"}: code

```
:is(.bar /* comment 3 */ ){color:red}
```
