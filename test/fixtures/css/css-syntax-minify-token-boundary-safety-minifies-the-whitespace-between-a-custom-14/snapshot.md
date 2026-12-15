## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,9] colon[9,10] number[10,11]integer whitespace[11,12] right-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,5] value[6,13]
      value: SimpleBlock[6,13] value="{"
        value[0]: Whitespace[7,8] value=" "
        value[1]: Ident[8,9] value="a"
        value[2]: Colon[9,10] value=":"
        value[3]: Number[10,11] value=1 integer value[10,11]
        value[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: {
    a: 1;
  };
}

```

## prints {"mode":"minify"}: code

```
a{--x:{a:1}}
```

## prints {"mode":"copy"}: code

```
a{--x:{ a:1 }}
```
