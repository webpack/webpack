## tokenizes: tokens

```
ident[0,3] colon[3,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,8] colon[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] right-curly-bracket[12,13] semicolon[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
```

## parses: errors

```
error[25,25]:eof-in-qualified-rule
```

## parses {"entry":"parseABlocksContents"}: tree

```
Declaration[0,13] name="--x" name[0,3] value[5,13]
  value: SimpleBlock[5,13] value="{"
    value[0]: Whitespace[6,7] value=" "
    value[1]: Ident[7,8] value="a"
    value[2]: Colon[8,9] value=":"
    value[3]: Whitespace[9,10] value=" "
    value[4]: Ident[10,11] value="b"
    value[5]: Whitespace[11,12] value=" "
Declaration[15,25] name="color" name[15,20] value[22,25]
  value: Ident[22,25] value="red"
```

## prints {"mode":"copy"}: code

```
--x: { a: b }; color: red
```
