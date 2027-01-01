## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] colon[14,15] whitespace[15,16] ident[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] at-keyword[40,49|41,49] whitespace[49,50] left-parenthesis[50,51] ident[51,54] colon[54,55] ident[55,56] whitespace[56,57] ident[57,58] error[63,63]:eof-in-comment comment[58,63|60,63|58,60]/* end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,39] name="supports" name[1,9] block[19,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,18] value="("
      value[0]: Ident[11,14] value="--a"
      value[1]: Colon[14,15] value=":"
      value[2]: Whitespace[15,16] value=" "
      value[3]: Ident[16,17] value="b"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[21,37] block[23,37]
      prelude[0]: Ident[21,22] value="a"
      prelude[1]: Whitespace[22,23] value=" "
      declarations: Declaration[25,36] name="color" name[25,30] value[32,35]
        value: Ident[32,35] value="red"
  rules[1]: AtRule[40,63] name="supports" name[41,49]
    prelude[0]: Whitespace[49,50] value=" "
    prelude[1]: SimpleBlock[50,63] value="("
      value[0]: Ident[51,54] value="--a"
      value[1]: Colon[54,55] value=":"
      value[2]: Ident[55,56] value="b"
      value[3]: Whitespace[56,57] value=" "
      value[4]: Ident[57,58] value="c"
```

## parses: errors

```
error[63,63]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
@supports (--a: b) {
  a {
    color: red;
  }
}
@supports (--a: b c /* d */);

```

## prints {"mode":"minify"}: code

```
@supports(--a:b){a{color:red}}@supports(--a:b c);
```

## prints {"mode":"copy"}: code

```
@supports (--a: b) { a { color: red } }
@supports (--a:b c/* d 
```
