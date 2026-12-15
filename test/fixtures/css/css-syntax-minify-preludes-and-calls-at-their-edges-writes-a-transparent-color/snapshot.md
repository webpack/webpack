## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,18]integer comma[18,19] number[19,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="color" name[2,7] value[8,21]
      value: Function[8,21] name="rgba" name[8,12]
        value[0]: Number[13,14] value=0 integer value[13,14]
        value[1]: Comma[14,15] value=","
        value[2]: Number[15,16] value=0 integer value[15,16]
        value[3]: Comma[16,17] value=","
        value[4]: Number[17,18] value=0 integer value[17,18]
        value[5]: Comma[18,19] value=","
        value[6]: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0, 0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0000}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{color:transparent}
```

## prints {"mode":"copy"}: code

```
a{color:rgba(0,0,0,0)}
```
