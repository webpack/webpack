## tokenizes: tokens

```
length 91543, sha256 a9f1a7d006f6768c
delim[0,1] ident[1,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] dimension[17,21|17,19|19,21]integer semicolon[21,22] ident[22,27] colon[27,28] function[28,36|28,35] number[36,37]integer rig
…
elim[12699,12700] ident[12700,12709] semicolon[12709,12710] ident[12710,12713] colon[12713,12714] number[12714,12715]integer right-curly-bracket[12715,12716] right-curly-bracket[12716,12717] end=12717
```

## parses: tree

```
length 147217, sha256 e0dc482d307f08c7
Stylesheet[0,12717]
  rules[0]: QualifiedRule[0,743] block[10,743]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,10] value="same-unit"
    declarations[0]: Declaration[11,21] name="widt
…
lue=39 integer value[12697,12699]
      declarations[41]: Declaration[12710,12715] name="--a" name[12710,12713] value[12714,12715]
        value: Number[12714,12715] value=2 integer value[12714,12715]
```

## prints {"mode":"beautify"}: code

```
length 15781, sha256 ef05b50cfacb923e
.same-unit {
  width: 10px;
  width: unread0(1);
  width: unread1(1);
  width: unread2(1);
  width: unread3(1);
  width: unread4(1);
  width: unread5(1);
  width: unread6(1);
  width: unread7(1);
  wi
…
2 !important;
    --a: 33 !important;
    --a: 34 !important;
    --a: 35 !important;
    --a: 36 !important;
    --a: 37 !important;
    --a: 38 !important;
    --a: 39 !important;
    --a: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
length 11829, sha256 47f23b6f53078f1e
.same-unit{width:unread0(1);width:unread1(1);width:unread2(1);width:unread3(1);width:unread4(1);width:unread5(1);width:unread6(1);width:unread7(1);width:unread8(1);width:unread9(1);width:unread10(1);w
…
rtant;--a:29!important;--a:30!important;--a:31!important;--a:32!important;--a:33!important;--a:34!important;--a:35!important;--a:36!important;--a:37!important;--a:38!important;--a:39!important;--a:2}}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
length 9993, sha256 fffa5d3a3595c6ce
.same-unit{width:unread0(1);width:unread1(1);width:unread2(1);width:unread3(1);width:unread4(1);width:unread5(1);width:unread6(1);width:unread7(1);width:unread8(1);width:unread9(1);width:unread10(1);w
…
rtant;--a:29!important;--a:30!important;--a:31!important;--a:32!important;--a:33!important;--a:34!important;--a:35!important;--a:36!important;--a:37!important;--a:38!important;--a:39!important;--a:2}}
```

## prints {"mode":"copy"}: code

```
length 12717, sha256 0844bc42954ae9ee
.same-unit{width:10px;width:unread0(1);width:unread1(1);width:unread2(1);width:unread3(1);width:unread4(1);width:unread5(1);width:unread6(1);width:unread7(1);width:unread8(1);width:unread9(1);width:un
…
rtant;--a:29!important;--a:30!important;--a:31!important;--a:32!important;--a:33!important;--a:34!important;--a:35!important;--a:36!important;--a:37!important;--a:38!important;--a:39!important;--a:2}}
```
