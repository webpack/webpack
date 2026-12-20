## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] number[13,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,18]integer comma[18,19] number[19,21]number right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="color" name[2,7] value[8,22]
      value: Function[8,22] name="rgba" name[8,12]
        value[0]: Number[13,14] value=0 integer value[13,14]
        value[1]: Comma[14,15] value=","
        value[2]: Number[15,16] value=0 integer value[15,16]
        value[3]: Comma[16,17] value=","
        value[4]: Number[17,18] value=0 integer value[17,18]
        value[5]: Comma[18,19] value=","
        value[6]: Number[19,21] value=0.5 value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0, 0, 0, 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","node 22.23.0"]}}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a{color:rgba(0,0,0,.5)}
```
