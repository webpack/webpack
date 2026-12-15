## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] dimension[15,19|15,16|16,19]integer left-curly-bracket[19,20] ident[20,28] colon[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] dimension[33,36|33,34|34,36]integer end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="A"
    declarations: Declaration[2,36] name="--MARGIN" name[2,10] value[11,36]
      value[0]: Dimension[11,14] name="PX" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,19] name="PXA" value=1 integer name[16,19] value[15,16]
      value[3]: SimpleBlock[19,36] value="{"
        value[0]: Ident[20,28] value="--MARGIN"
        value[1]: Colon[28,29] value=":"
        value[2]: Dimension[29,32] name="PX" value=1 integer name[30,32] value[29,30]
        value[3]: Whitespace[32,33] value=" "
        value[4]: Dimension[33,36] name="PX" value=1 integer name[34,36] value[33,34]
```

## prints {"mode":"beautify"}: code

```
A {
  --MARGIN: 1PX 1PXA{--MARGIN:1PX 1PX};
}

```

## prints {"mode":"minify"}: code

```
A{--MARGIN:1PX 1PXA{--MARGIN:1PX 1PX
```

## prints {"mode":"copy"}: code

```
A{--MARGIN:1PX 1PXA{--MARGIN:1PX 1PX
```
