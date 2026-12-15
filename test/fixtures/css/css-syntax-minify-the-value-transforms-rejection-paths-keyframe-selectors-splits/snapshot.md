## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] colon[13,14] function[14,17|14,16] ident[17,21] comma[21,22] ident[22,24] right-parenthesis[24,25] comma[25,26] ident[26,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="keyframes" name[1,10] block[12,42]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,41] block[30,41]
      prelude[0]: Colon[13,14] value=":"
      prelude[1]: Function[14,25] name="is" name[14,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Comma[21,22] value=","
        value[2]: Ident[22,24] value="to"
      prelude[2]: Comma[25,26] value=","
      prelude[3]: Ident[26,30] value="from"
      declarations: Declaration[31,40] name="opacity" name[31,38] value[39,40]
        value: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  :is(from, to),
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{:is(from,to),0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{:is(from,to),from{opacity:0}}
```
