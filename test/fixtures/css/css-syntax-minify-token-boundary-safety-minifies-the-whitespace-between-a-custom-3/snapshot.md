## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,10] comma[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] comma[16,17] dimension[17,20|17,18|18,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="--x" name[2,5] value[6,20]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Comma[10,11] value=","
      value[3]: Whitespace[11,12] value=" "
      value[4]: Dimension[12,15] name="px" value=2 integer name[13,15] value[12,13]
      value[5]: Whitespace[15,16] value=" "
      value[6]: Comma[16,17] value=","
      value[7]: Dimension[17,20] name="px" value=3 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px , 2px ,3px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px,2px,3px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px , 2px ,3px}
```
