## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,20] colon[20,21] whitespace[21,22] number[22,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[6,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,23] name="--Foo-barBaz" name[8,20] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
:root {
  --Foo-barBaz: 0;
}

```

## prints {"mode":"minify"}: code

```
:root{--Foo-barBaz:0}
```

## prints {"mode":"copy"}: code

```
:root { --Foo-barBaz: 0; }
```
