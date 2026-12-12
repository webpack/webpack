## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,11] whitespace[11,12] delim[12,13] whitespace[13,14] string[14,19|15,18] whitespace[19,20] ident[20,21] whitespace[21,22] right-square-bracket[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude: SimpleBlock[0,23] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,5] value="foo"
      value[2]: Whitespace[5,6] value=" "
      value[3]: Delim[6,7] value="|"
      value[4]: Whitespace[7,8] value=" "
      value[5]: Ident[8,11] value="bar"
      value[6]: Whitespace[11,12] value=" "
      value[7]: Delim[12,13] value="="
      value[8]: Whitespace[13,14] value=" "
      value[9]: String[14,19] value="baz" value[15,18]
      value[10]: Whitespace[19,20] value=" "
      value[11]: Ident[20,21] value="i"
      value[12]: Whitespace[21,22] value=" "
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo | bar = "baz" i] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[foo| bar=baz i]{color:red}
```

## prints {"mode":"copy"}: code

```
[ foo | bar = "baz" i ]{color:red}
```
