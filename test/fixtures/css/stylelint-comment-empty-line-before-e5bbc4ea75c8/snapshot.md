## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,30|6,28|4,6]/* whitespace[30,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[32,43] name="color" name[32,37] value[39,43]
      value: Ident[39,43] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  /** shared-line comment */
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```
a { /** shared-line comment */
 color: pink; }
```
