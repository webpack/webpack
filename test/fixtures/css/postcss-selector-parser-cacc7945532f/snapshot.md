## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,6] whitespace[6,7] delim[7,8] delim[8,9] whitespace[9,10] ident[10,12] whitespace[12,13] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: SimpleBlock[0,14] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,6] value="href"
      value[2]: Whitespace[6,7] value=" "
      value[3]: Delim[7,8] value="|"
      value[4]: Delim[8,9] value="="
      value[5]: Whitespace[9,10] value=" "
      value[6]: Ident[10,12] value="en"
      value[7]: Whitespace[12,13] value=" "
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
[href|="en"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href|=en]{color:red}
```

## prints {"mode":"copy"}: code

```
[ href |= en ]{color:red}
```
