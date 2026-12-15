## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,7|2,6] number[7,8]integer whitespace[8,9] delim[9,10] whitespace[10,11] number[11,12]integer right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,13] name="test" name[2,6]
      value[0]: Number[7,8] value=1 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Delim[9,10] value="+"
      value[3]: Whitespace[10,11] value=" "
      value[4]: Number[11,12] value=2 integer value[11,12]
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
::test(1 + 2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::test(1 + 2){color:red}
```

## prints {"mode":"copy"}: code

```
::test(1 + 2){color:red}
```
