## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,4] whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,11] whitespace[11,12] delim[12,13] whitespace[13,14] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude: SimpleBlock[0,15] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,4] value="ns"
      value[2]: Whitespace[4,5] value=" "
      value[3]: Delim[5,6] value="|"
      value[4]: Whitespace[6,7] value=" "
      value[5]: Ident[7,11] value="href"
      value[6]: Whitespace[11,12] value=" "
      value[7]: Delim[12,13] value="="
      value[8]: Whitespace[13,14] value=" "
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
[ns | href =] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[ns | href=]{color:red}
```

## prints {"mode":"copy"}: code

```
[ ns | href = ]{color:red}
```
