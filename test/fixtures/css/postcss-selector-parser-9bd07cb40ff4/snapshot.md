## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] ident[6,10] whitespace[10,11] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Delim[2,3] value="*"
      value[2]: Whitespace[3,4] value=" "
      value[3]: Delim[4,5] value="|"
      value[4]: Whitespace[5,6] value=" "
      value[5]: Ident[6,10] value="href"
      value[6]: Whitespace[10,11] value=" "
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[* | href] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[*| href]{color:red}
```

## prints {"mode":"copy"}: code

```
[ * | href ]{color:red}
```
