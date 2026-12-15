## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] whitespace[9,10] number[10,11]integer whitespace[11,12] delim[12,13] whitespace[13,14] number[14,15]integer whitespace[15,16] comment[16,29|18,27|16,18]/* whitespace[29,30] delim[30,31] whitespace[31,32] number[32,33]integer whitespace[33,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[35,46]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,35] name="unknown" name[1,8]
      value[0]: Whitespace[9,10] value=" "
      value[1]: Number[10,11] value=1 integer value[10,11]
      value[2]: Whitespace[11,12] value=" "
      value[3]: Delim[12,13] value="+"
      value[4]: Whitespace[13,14] value=" "
      value[5]: Number[14,15] value=2 integer value[14,15]
      value[6]: Whitespace[15,16] value=" "
      value[7]: Whitespace[29,30] value=" "
      value[8]: Delim[30,31] value="+"
      value[9]: Whitespace[31,32] value=" "
      value[10]: Number[32,33] value=3 integer value[32,33]
      value[11]: Whitespace[33,34] value=" "
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
:unknown( 1 + 2 /* comment */ + 3 ) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:unknown(1 + 2 + 3){color:red}
```

## prints {"mode":"copy"}: code

```
:unknown( 1 + 2 /* comment */ + 3 ){color:red}
```
