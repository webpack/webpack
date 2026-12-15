## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] comment[6,10|8,8|6,8]/* string[10,12|11,11] comment[12,23|14,21|12,14]/* right-square-bracket[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude: SimpleBlock[0,24] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[10,12] value[11,11]
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
[href=/**/""/* value */] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=""]{color:red}
```

## prints {"mode":"copy"}: code

```
[href=/**/""/* value */]{color:red}
```
