## tokenizes: tokens

```
colon[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[8,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,7] value="export"
    prelude[2]: Whitespace[7,8] value=" "
    declarations: Declaration[10,26] name="my-property" name[10,21] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
:export {
  my-property: red;
}

```

## prints {"mode":"minify"}: code

```
:export{my-property:red}
```

## prints {"mode":"copy"}: code

```
:export { my-property: red; }
```
