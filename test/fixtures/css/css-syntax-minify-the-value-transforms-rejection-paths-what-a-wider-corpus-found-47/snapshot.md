## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] whitespace[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] whitespace[27,28] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] semicolon[36,37] ident[37,40] colon[40,41] function[41,45|41,44] ident[45,48] right-parenthesis[48,49] whitespace[49,50] left-square-bracket[50,51] ident[51,52] right-square-bracket[52,53] semicolon[53,54] ident[54,57] colon[57,58] left-parenthesis[58,59] dimension[59,62|59,60|60,62]integer right-parenthesis[62,63] whitespace[63,64] function[64,68|64,67] ident[68,71] right-parenthesis[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[5,73]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations[0]: Declaration[6,36] name="--b" name[6,9] value[10,36]
      value[0]: Function[10,18] name="var" name[10,13]
        value: Ident[14,17] value="--w"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Function[19,27] name="var" name[19,22]
        value: Ident[23,26] value="--s"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Function[28,36] name="var" name[28,31]
        value: Ident[32,35] value="--c"
    declarations[1]: Declaration[37,53] name="--t" name[37,40] value[41,53]
      value[0]: Function[41,49] name="var" name[41,44]
        value: Ident[45,48] value="--a"
      value[1]: Whitespace[49,50] value=" "
      value[2]: SimpleBlock[50,53] value="["
        value: Ident[51,52] value="x"
    declarations[2]: Declaration[54,72] name="--u" name[54,57] value[58,72]
      value[0]: SimpleBlock[58,63] value="("
        value: Dimension[59,62] name="px" value=1 integer name[60,62] value[59,60]
      value[1]: Whitespace[63,64] value=" "
      value[2]: Function[64,72] name="var" name[64,67]
        value: Ident[68,71] value="--a"
```

## prints {"mode":"beautify"}: code

```
:root {
  --b: var(--w) var(--s) var(--c);
  --t: var(--a) [x];
  --u: (1px) var(--a);
}

```

## prints {"mode":"minify"}: code

```
:root{--b:var(--w) var(--s) var(--c);--t:var(--a)[x];--u:(1px)var(--a)}
```

## prints {"mode":"copy"}: code

```
:root{--b:var(--w) var(--s) var(--c);--t:var(--a) [x];--u:(1px) var(--a)}
```
