## tokenizes: tokens

```
colon[0,1] ident[1,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,25] colon[25,26] whitespace[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[12,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,11] value="not-export"
    prelude[2]: Whitespace[11,12] value=" "
    declarations: Declaration[14,28] name="my-property" name[14,25] value[27,28]
      value: Number[27,28] value=1 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
:not-export {
  my-property: 1;
}

```

## prints {"mode":"minify"}: code

```
:not-export{my-property:1}
```

## prints {"mode":"copy"}: code

```
:not-export { my-property: 1; }
```
