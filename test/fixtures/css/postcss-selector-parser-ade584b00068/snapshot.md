## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,11] whitespace[11,12] delim[12,13] whitespace[13,14] ident[14,17] whitespace[17,18] right-square-bracket[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude: SimpleBlock[0,19] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,5] value="foo"
      value[2]: Whitespace[5,6] value=" "
      value[3]: Delim[6,7] value="|"
      value[4]: Whitespace[7,8] value=" "
      value[5]: Ident[8,11] value="bar"
      value[6]: Whitespace[11,12] value=" "
      value[7]: Delim[12,13] value="="
      value[8]: Whitespace[13,14] value=" "
      value[9]: Ident[14,17] value="baz"
      value[10]: Whitespace[17,18] value=" "
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[foo | bar = baz] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[foo| bar=baz]{color:red}
```

## prints {"mode":"copy"}: code

```
[ foo | bar = baz ]{color:red}
```
