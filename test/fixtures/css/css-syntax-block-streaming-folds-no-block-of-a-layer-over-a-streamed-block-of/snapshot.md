## tokenizes: tokens

```
length 622871, sha256 f1b996963fda7368
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,26] left-curly-bracket[
…
6] left-curly-bracket[74136,74137] ident[74137,74142] colon[74142,74143] ident[74143,74147] right-curly-bracket[74147,74148] right-curly-bracket[74148,74149] right-curly-bracket[74149,74150] end=74150
```

## parses: tree

```
length 1293329, sha256 913f702e939d683a
Stylesheet[0,74150]
  rules: AtRule[0,74150] name="layer" name[1,6] block[12,74150]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="outer"
    rules[0]: AtRule[13,38] name
…
"
        prelude[1]: Ident[74131,74136] value="three"
        declarations: Declaration[74137,74147] name="color" name[74137,74142] value[74143,74147]
          value: Ident[74143,74147] value="teal"
```

## prints {"mode":"beautify"}: code

```
length 128214, sha256 f595e856d4065166
@layer outer {
  @layer a {
    .one {
      color: red;
    }
  }
  @layer a {
    .c0 > d0:hover {
      color: red;
      margin: 1px;
    }
    .c1 > d1:hover {
      color: red;
      margin: 2px
…
798 > d1798:hover {
      color: red;
      margin: 1799px;
    }
    .c1799 > d1799:hover {
      color: red;
      margin: 1800px;
    }
  }
  @layer a {
    .three {
      color: teal;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 74130, sha256 c530e920bc179d6f
@layer outer{@layer a{.one{color:red}.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;marg
…
:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.three{color:teal}}}
```

## prints {"mode":"copy"}: code

```
length 74150, sha256 6b5b84d1353b5f3e
@layer outer{@layer a{.one{color:red}}@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{colo
…
1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}@layer a{.three{color:teal}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 74130, sha256 c530e920bc179d6f
@layer outer{@layer a{.one{color:red}.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;marg
…
:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.three{color:teal}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 620264, sha256 f2eea536bb6f3953
AtRule[0,6] index=0 rangeOf:block=[12,6] fieldCount:declarations=0 fieldCount:rules=0
AtRule[13,38] index=0 rangeOf:block=[21,38] fieldCount:declarations=0 fieldCount:rules=1
QualifiedRule[22,37] inde
…
=[74136,74148] fieldCount:declarations=1 fieldCount:rules=0
Declaration[74137,74147] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
/AtRule
```
