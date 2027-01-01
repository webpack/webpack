## tokenizes: tokens

```
comment[0,4|2,2|0,2]/* ident[4,8] left-curly-bracket[8,9] ident[9,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] ident[29,33] left-curly-bracket[33,34] ident[34,55] colon[55,56] semicolon[56,57] ident[57,59] colon[59,60] left-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[4,61]
  rules[0]: QualifiedRule[4,29] block[8,29]
    prelude: Ident[4,8] value="from"
    declarations: Declaration[9,28] name="FONT-VaRIaNT-CaPS" name[9,26] value[27,28]
      value: Ident[27,28] value="a"
  rules[1]: QualifiedRule[29,61] block[33,61]
    prelude: Ident[29,33] value="from"
    declarations[0]: Declaration[34,56] name="aaaa-aaaaaaaaaa-aaaaa" name[34,55]
    declarations[1]: Declaration[57,61] name="--" name[57,59] value[60,61]
      value: SimpleBlock[60,61] value="{"
```

## prints {"mode":"beautify"}: code

```
/**/
from {
  font-variant-caps: a;
}
from {
  aaaa-aaaaaaaaaa-aaaaa: ;
  --: {};
}

```

## prints {"mode":"minify"}: code

```
from{--:{};font-variant-caps:a}
```

## prints {"mode":"copy"}: code

```
/**/from{FONT-VaRIaNT-CaPS:a}from{aaaa-aaaaaaaaaa-aaaaa:;--:{
```
