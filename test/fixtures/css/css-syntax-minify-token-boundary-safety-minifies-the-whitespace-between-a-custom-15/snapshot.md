## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-parenthesis[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-parenthesis[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] right-parenthesis[14,15] whitespace[15,16] right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: SimpleBlock[6,17] value="("
        value[0]: Whitespace[7,8] value=" "
        value[1]: Ident[8,9] value="a"
        value[2]: Whitespace[9,10] value=" "
        value[3]: SimpleBlock[10,15] value="("
          value[0]: Whitespace[11,12] value=" "
          value[1]: Ident[12,13] value="b"
          value[2]: Whitespace[13,14] value=" "
        value[4]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: ( a ( b ) );
}

```

## prints {"mode":"minify"}: code

```
a{--x:(a (b))}
```

## prints {"mode":"copy"}: code

```
a{--x:( a ( b ) )}
```
