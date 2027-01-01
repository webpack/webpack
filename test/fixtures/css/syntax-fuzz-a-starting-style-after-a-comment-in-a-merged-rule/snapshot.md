## tokenizes: tokens

```
left-curly-bracket[0,1] right-curly-bracket[1,2] left-square-bracket[2,3] ident[3,4] delim[4,5] string[5,7|6,6] right-square-bracket[7,8] left-curly-bracket[8,9] comment[9,13|11,11|9,11]/* at-keyword[13,28|14,28] left-curly-bracket[28,29] ident[29,35] colon[35,36] number[36,37]integer end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,2] block[0,2]
  rules[1]: QualifiedRule[2,37] block[8,37]
    prelude: SimpleBlock[2,8] value="["
      value[0]: Ident[3,4] value="a"
      value[1]: Delim[4,5] value="="
      value[2]: String[5,7] value[6,6]
    rules: AtRule[13,37] name="starting-style" name[14,28] block[28,37]
      declarations: Declaration[29,37] name="margin" name[29,35] value[36,37]
        value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
 {
}
[a=""] {
  /**/
  @starting-style {
    margin: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
[a=""]{@starting-style{margin:0}}
```

## prints {"mode":"copy"}: code

```
{}[a='']{/**/@starting-style{margin:0
```
