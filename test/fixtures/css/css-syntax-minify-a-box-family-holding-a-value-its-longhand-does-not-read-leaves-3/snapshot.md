## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="inset" name[2,7] value[8,23]
      value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,15] name="px" value=2 integer name[13,15] value[12,13]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
      value[5]: Whitespace[19,20] value=" "
      value[6]: Ident[20,23] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 1px 2px 3px foo;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px 3px foo}
```

## prints {"mode":"minify","environment":{"browsers":["edge 18"]}}: code

```
a{inset:1px 2px 3px foo}
```

## prints {"mode":"copy"}: code

```
a{inset:1px 2px 3px foo}
```
