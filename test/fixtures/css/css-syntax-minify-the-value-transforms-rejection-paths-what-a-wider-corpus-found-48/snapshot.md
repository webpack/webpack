## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] whitespace[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] whitespace[27,28] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] semicolon[36,37] ident[37,40] colon[40,41] function[41,45|41,44] ident[45,48] right-parenthesis[48,49] left-square-bracket[49,50] ident[50,51] right-square-bracket[51,52] semicolon[52,53] ident[53,56] colon[56,57] left-parenthesis[57,58] dimension[58,61|58,59|59,61]integer right-parenthesis[61,62] function[62,66|62,65] ident[66,69] right-parenthesis[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[5,71]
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
    declarations[1]: Declaration[37,52] name="--t" name[37,40] value[41,52]
      value[0]: Function[41,49] name="var" name[41,44]
        value: Ident[45,48] value="--a"
      value[1]: SimpleBlock[49,52] value="["
        value: Ident[50,51] value="x"
    declarations[2]: Declaration[53,70] name="--u" name[53,56] value[57,70]
      value[0]: SimpleBlock[57,62] value="("
        value: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
      value[1]: Function[62,70] name="var" name[62,65]
        value: Ident[66,69] value="--a"
```

## prints {"mode":"beautify"}: code

```
:root {
  --b: var(--w) var(--s) var(--c);
  --t: var(--a)[x];
  --u: (1px)var(--a);
}

```

## prints {"mode":"minify"}: code

```
:root{--b:var(--w) var(--s) var(--c);--t:var(--a)[x];--u:(1px)var(--a)}
```

## prints {"mode":"copy"}: code

```
:root{--b:var(--w) var(--s) var(--c);--t:var(--a)[x];--u:(1px)var(--a)}
```
