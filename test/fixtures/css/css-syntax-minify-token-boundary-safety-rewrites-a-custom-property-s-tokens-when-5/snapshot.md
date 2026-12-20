## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] hash[22,31|23,31]# right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="--x" name[2,5] value[6,31]
      value[0]: Dimension[6,9] name="px" value=0 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Dimension[10,13] name="px" value=0 integer name[11,13] value[10,11]
      value[3]: Whitespace[13,14] value=" "
      value[4]: Dimension[14,17] name="px" value=0 integer name[15,17] value[14,15]
      value[5]: Whitespace[17,18] value=" "
      value[6]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
      value[7]: Whitespace[21,22] value=" "
      value[8]: Hash[22,31] value="ffffffcc" id name[23,31]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 0px 0px 0px 2px #ffffffcc;
}

```

## prints {"mode":"minify"}: code

```
a{--x:0px 0px 0px 2px #ffffffcc}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:0px 0px 0px 2px #fffc}
```

## prints {"mode":"copy"}: code

```
a{--x:0px 0px 0px 2px #ffffffcc}
```
