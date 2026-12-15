## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,14] colon[14,15] whitespace[15,16] number[16,17]integer semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[6,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,17] name="--foo-" name[8,14] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo-: 0;
}

```

## prints {"mode":"minify"}: code

```
:root{--foo-:0}
```

## prints {"mode":"copy"}: code

```
:root { --foo-: 0; }
```
