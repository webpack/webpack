## tokenizes: tokens

```
ident[0,3] colon[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[9,12] block[10,12]
    prelude: Ident[9,10] value="b"
```

## prints {"mode":"beautify"}: code

```
b {
}

```

## prints {"mode":"copy"}: code

```
--a:{x:1}b{}
```

## prints {"visit":{"types":["QualifiedRule"],"fields":["source"]},"skip":{"selectorPrelude":true}}: visits

```
QualifiedRule[9,12] source="b{}"
/QualifiedRule
```
