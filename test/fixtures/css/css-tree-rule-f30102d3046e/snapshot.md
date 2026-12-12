## tokenizes: tokens

```
ident[0,2] whitespace[2,4] comma[4,5] whitespace[5,7] ident[7,9] whitespace[9,11] left-curly-bracket[11,12] whitespace[12,14] ident[14,15] whitespace[15,17] colon[17,18] whitespace[18,20] ident[20,21] whitespace[21,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[11,24]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Whitespace[2,4] value="  "
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,7] value="  "
    prelude[4]: Ident[7,9] value="s1"
    prelude[5]: Whitespace[9,11] value="  "
    declarations: Declaration[14,23] name="p" name[14,15] value[20,21]
      value: Ident[20,21] value="v"
```

## prints {"mode":"beautify"}: code

```
s0 , s1 {
  p: v;
}
```

## prints {"mode":"minify"}: code

```
s0,s1{p:v}
```

## prints {"mode":"copy"}: code

```
s0  ,  s1  {  p  :  v  }
```
