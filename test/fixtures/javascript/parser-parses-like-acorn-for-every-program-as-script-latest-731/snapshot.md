## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] :[8,9] name[10,11] :[11,12] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: IfStatement[0,15]
    test: Identifier[4,5] name="x"
    consequent: LabeledStatement[7,15]
      label: Identifier[7,8] name="a"
      body: LabeledStatement[10,15]
        label: Identifier[10,11] name="b"
        body: ExpressionStatement[13,15]
          expression: Identifier[13,14] name="c"
```

## prints {"mode":"beautify"}: code

```
if (x) a: b: c;
```

## prints {"mode":"minify"}: code

```
if(x)a:b:c;
```
