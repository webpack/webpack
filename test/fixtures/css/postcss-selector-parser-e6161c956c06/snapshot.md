## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,8] whitespace[8,9] comment[9,24|11,22|9,11]/* right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,25] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,8] value="bar"
      value[2]: Whitespace[8,9] value=" "
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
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
:is(.bar /* comment 3 */){color:red}
```
