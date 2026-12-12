## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,8] whitespace[8,9] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Delim[2,3] value="|"
      value[2]: Whitespace[3,4] value=" "
      value[3]: Ident[4,8] value="href"
      value[4]: Whitespace[8,9] value=" "
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[| href] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
[| href]{color:red}
```

## prints {"mode":"copy"}: code

```
[ | href ]{color:red}
```
