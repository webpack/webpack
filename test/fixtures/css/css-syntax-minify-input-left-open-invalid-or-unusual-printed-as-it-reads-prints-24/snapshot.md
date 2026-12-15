## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] left-curly-bracket[23,24] ident[24,25] comment[25,29|27,27|25,27]/* whitespace[29,30] ident[30,31] at-keyword[31,37|32,37] whitespace[37,38] ident[38,43] left-curly-bracket[43,44] at-keyword[44,50|45,50] whitespace[50,51] ident[51,52] left-curly-bracket[52,53] right-curly-bracket[53,54] left-curly-bracket[54,55] ident[55,56] comment[56,60|58,58|56,58]/* whitespace[60,61] ident[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="media" name[1,6] block[12,62]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: AtRule[13,23] name="layer" name[14,19] block[21,23]
      prelude[0]: Whitespace[19,20] value=" "
      prelude[1]: Ident[20,21] value="x"
    rules[1]: QualifiedRule[23,62] block[23,62]
      rules: QualifiedRule[24,62] block[43,62]
        prelude[0]: Ident[24,25] value="y"
        prelude[1]: Whitespace[29,30] value=" "
        prelude[2]: Ident[30,31] value="z"
        prelude[3]: AtKeyword[31,37] value="media" name[32,37]
        prelude[4]: Whitespace[37,38] value=" "
        prelude[5]: Ident[38,43] value="print"
        rules[0]: AtRule[44,54] name="layer" name[45,50] block[52,54]
          prelude[0]: Whitespace[50,51] value=" "
          prelude[1]: Ident[51,52] value="x"
        rules[1]: QualifiedRule[54,62] block[54,62]
```

## parses: errors

```
error[62,62]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media print {
  @layer x {
  }
   {
    y/**/ z@media print {
      @layer x {
      }
       {
        y/**/ z;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{@layer x{}{y z@media print{@layer x{}{y/**/ z}}}}
```

## prints {"environment":{"browsers":["ie 9"]},"mode":"minify"}: code

```
@media print{@layer x{}{y z@media print{@layer x{}{y/**/ z}}}}
```

## prints {"mode":"copy"}: code

```
@media print{@layer x{}{y/**/ z@media print{@layer x{}{y/**/ z
```
