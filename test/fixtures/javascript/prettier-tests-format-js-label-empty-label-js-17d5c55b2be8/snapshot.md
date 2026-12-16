## tokenizes: tokens

```
name[0,1] :[1,2] ;[2,3] name[4,5] name[7,8] :[8,9] comment[10,23|12,21|10,12]/* ;[23,24] name[25,26] :[26,27] ;[28,29] comment[29,42|31,40|29,31]/* name[43,44] comment[45,58|47,56|45,47]/* :[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: LabeledStatement[0,3]
    label: Identifier[0,1] name="a"
    body: EmptyStatement[2,3]
  body[1]: ExpressionStatement[4,5]
    expression: Identifier[4,5] name="b"
  body[2]: LabeledStatement[7,24]
    label: Identifier[7,8] name="a"
    body: EmptyStatement[23,24]
  body[3]: LabeledStatement[25,29]
    label: Identifier[25,26] name="a"
    body: EmptyStatement[28,29]
  body[4]: LabeledStatement[43,60]
    label: Identifier[43,44] name="a"
    body: EmptyStatement[59,60]
```

## prints {"mode":"beautify"}: code

```
a: ;
b;

a: ;
a: ;
a: ;
```

## prints {"mode":"minify"}: code

```
a:;b;a:;a:;a:;
```

## prints {"mode":"copy"}: code

```
a:;
b

a: /* comment */;
a: ;/* comment */
a /* comment */:;

```
