## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] string[18,21|19,20] right-parenthesis[21,22] semicolon[22,23] ident[23,24] colon[24,25] function[25,29|25,28] function[29,33|29,32] ident[33,36] right-parenthesis[36,37] function[37,41|37,40] ident[41,44] right-parenthesis[44,45] right-parenthesis[45,46] semicolon[46,47] ident[47,48] colon[48,49] left-parenthesis[49,50] function[50,54|50,53] ident[54,55] right-parenthesis[55,56] string[56,59|57,58] right-parenthesis[59,60] semicolon[60,61] ident[61,62] colon[62,63] function[63,67|63,66] function[67,71|67,70] right-parenthesis[71,72] string[72,75|73,74] whitespace[75,76] function[76,78|76,77] ident[78,79] right-parenthesis[79,80] string[80,83|81,82] right-parenthesis[83,84] right-curly-bracket[84,85] whitespace[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,85] block[1,85]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="--a" name[2,5] value[6,22]
      value: Function[6,22] name="foo" name[6,9]
        value[0]: Function[10,18] name="var" name[10,13]
          value: Ident[14,17] value="--x"
        value[1]: String[18,21] value="x" value[19,20]
    declarations[1]: Declaration[23,46] name="b" name[23,24] value[25,46]
      value: Function[25,46] name="foo" name[25,28]
        value[0]: Function[29,37] name="var" name[29,32]
          value: Ident[33,36] value="--x"
        value[1]: Function[37,45] name="var" name[37,40]
          value: Ident[41,44] value="--y"
    declarations[2]: Declaration[47,60] name="c" name[47,48] value[49,60]
      value: SimpleBlock[49,60] value="("
        value[0]: Function[50,56] name="env" name[50,53]
          value: Ident[54,55] value="d"
        value[1]: String[56,59] value="x" value[57,58]
    declarations[3]: Declaration[61,84] name="e" name[61,62] value[63,84]
      value: Function[63,84] name="foo" name[63,66]
        value[0]: Function[67,72] name="--f" name[67,70]
        value[1]: String[72,75] value="x" value[73,74]
        value[2]: Whitespace[75,76] value=" "
        value[3]: Function[76,80] name="g" name[76,77]
          value: Ident[78,79] value="h"
        value[4]: String[80,83] value="x" value[81,82]
```

## prints {"mode":"beautify"}: code

```
a {
  --a: foo(var(--x)'x');
  b: foo(var(--x) var(--y));
  c: (env(d)'x');
  e: foo(--f() 'x' g(h) 'x');
}

```

## prints {"mode":"minify"}: code

```
a{--a:foo(var(--x)'x');b:foo(var(--x)var(--y));c:(env(d)"x");e:foo(--f()"x" g(h)"x")}
```

## prints {"mode":"copy"}: code

```
a{--a:foo(var(--x)'x');b:foo(var(--x)var(--y));c:(env(d)'x');e:foo(--f()'x' g(h)'x')}

```
