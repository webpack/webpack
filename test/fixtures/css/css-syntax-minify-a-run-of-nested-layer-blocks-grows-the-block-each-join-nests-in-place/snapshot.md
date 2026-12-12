## tokenizes: tokens

```
length 4883, sha256 e6d238c06e186d90
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] delim[22,23] ident[23,25] left-curly-bracket[25,2
…
[474,475] ident[475,477] left-curly-bracket[477,478] ident[478,481] colon[481,482] number[482,483]integer right-curly-bracket[483,484] right-curly-bracket[484,485] right-curly-bracket[485,486] end=486
```

## parses: tree

```
length 7994, sha256 bf91b41d5d061909
Stylesheet[0,486]
  rules[0]: AtRule[0,38] name="layer" name[1,6] block[8,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: AtRule[9,37] name="media" name[1
…
lue="."
        prelude[1]: Ident[475,477] value="f1"
        declarations: Declaration[478,483] name="top" name[478,481] value[482,483]
          value: Number[482,483] value=0 integer value[482,483]
```

## prints {"mode":"beautify"}: code

```
length 870, sha256 7ec44159c74e502f
@layer a {
  @media print {
    .c0 {
      z-index: 0;
    }
  }
}@layer a {
  @media print {
    .c1 {
      z-index: 1;
    }
  }
}@layer a {
  @media print {
    .c2 {
      z-index: 2;
    }
  }

…
  @media print {
    .d {
      top: 0;
    }
  }
  .e {
    top: 0;
  }
}@layer a {
  @media print {
    .f0 {
      top: 0;
    }
  }
}@layer a {
  @media print {
    .f1 {
      top: 0;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
@layer a{@media print{.c0{z-index:0}.c2{z-index:2}.c3{z-index:3}.c1{z-index:1}@supports(display:grid){.s0{top:0}.s1{top:1px}.s2{top:2px}}.d{top:0}}.e{top:0}@media print{.f0,.f1{top:0}}}
```

## prints {"mode":"copy"}: code

```
length 486, sha256 0fc40512ed6c8616
@layer a{@media print{.c0{z-index:0}}}@layer a{@media print{.c1{z-index:1}}}@layer a{@media print{.c2{z-index:2}}}@layer a{@media print{.c3{z-index:3}}}@layer a{@media print{.c1{z-index:1}}}@layer a{@
…
isplay:grid){.s1{top:1px}}}}@layer a{@media print{@supports (display:grid){.s2{top:2px}}}}@layer a{@media print{.d{top:0}}.e{top:0}}@layer a{@media print{.f0{top:0}}}@layer a{@media print{.f1{top:0}}}
```
