## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer comment[10,15|12,13|10,12]/* number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: SimpleBlock[6,17] value="{"
        value[0]: Ident[7,8] value="a"
        value[1]: Colon[8,9] value=":"
        value[2]: Number[9,10] value=1 integer value[9,10]
        value[3]: Number[15,16] value=2 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: {
    a: 1 /*c*/ 2;
  };
}

```

## prints {"mode":"minify"}: code

```
a{--x:{a:1 2}}
```

## prints {"mode":"copy"}: code

```
a{--x:{a:1/*c*/2}}
```
