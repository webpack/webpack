## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] whitespace[2,3] delim[3,4] delim[4,5] whitespace[5,6] ident[6,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,25] block[9,25]
    prelude[0]: SimpleBlock[0,8] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Whitespace[2,3] value=" "
      value[2]: Delim[3,4] value="|"
      value[3]: Delim[4,5] value="="
      value[4]: Whitespace[5,6] value=" "
      value[5]: Ident[6,7] value="b"
    prelude[1]: Whitespace[8,9] value=" "
    declarations: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[a|="b"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a|=b]{color:red}
```

## prints {"mode":"minify","visit":{"types":["Whitespace"]}}: code

```
[a|=b]{color:red}
```

## prints {"mode":"minify","visit":{"types":["Whitespace"]}}: visits

```
Whitespace[2,3]
/Whitespace
Whitespace[5,6]
/Whitespace
Whitespace[8,9]
/Whitespace
```

## prints {"mode":"copy"}: code

```
[a |= b] {
	color: red;
}

```
