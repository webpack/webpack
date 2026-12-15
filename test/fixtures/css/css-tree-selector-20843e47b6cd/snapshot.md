## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,4] whitespace[4,6] delim[6,7] whitespace[7,9] ident[9,10] whitespace[10,12] right-square-bracket[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude: SimpleBlock[0,13] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,4] value="a"
      value[2]: Whitespace[4,6] value="  "
      value[3]: Delim[6,7] value="="
      value[4]: Whitespace[7,9] value="  "
      value[5]: Ident[9,10] value="b"
      value[6]: Whitespace[10,12] value="  "
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
[a="b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a=b]{color:red}
```

## prints {"mode":"copy"}: code

```
[  a  =  b  ]{color:red}
```
