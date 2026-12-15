## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] ident[19,28] whitespace[28,29] ident[29,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="display" name[4,11] value[13,38]
      value[0]: Ident[13,18] value="block"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,28] value="flow-root"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,38] value="list-item"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block flow-root list-item;
}

```

## prints {"mode":"minify"}: code

```
a{display:block flow-root list-item}
```

## prints {"mode":"copy"}: code

```
a { display: block flow-root list-item; }
```
