## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] switch[5,11] ([11,12] name[12,13] ([13,14] )[14,15] )[15,16] {[16,17] default[17,24] :[24,25] name[25,26] ([26,27] )[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: IfStatement[0,29]
    test: Identifier[3,4] name="c"
    consequent: SwitchStatement[5,29]
      discriminant: CallExpression[12,15]
        callee: Identifier[12,13] name="q"
      cases: SwitchCase[17,28]
        consequent: ExpressionStatement[25,28]
          expression: CallExpression[25,28]
            callee: Identifier[25,26] name="g"
```

## prints {"mode":"beautify"}: code

```
if (c) switch (q()) {
  default:
    g();
}
```

## prints {"mode":"minify"}: code

```
if(c)switch(q()){default:g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
if(c)q(),g();
```

## prints {"mode":"copy"}: code

```
if(c)switch(q()){default:g()}
```
