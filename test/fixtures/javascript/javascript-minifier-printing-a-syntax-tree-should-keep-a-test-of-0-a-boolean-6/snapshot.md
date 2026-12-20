## tokenizes: tokens

```
if[0,2] ([2,3] num[3,4] ==/!=/===/!==[4,7] ([7,8] name[8,9] &[9,10] num[10,11] )[11,12] )[12,13] name[13,14] ([14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: IfStatement[0,16]
    test: BinaryExpression[3,12] operator="!=="
      left: Literal[3,4] value=0 raw="0"
      right: BinaryExpression[8,11] operator="&"
        left: Identifier[8,9] name="x"
        right: Literal[10,11] value=4 raw="4"
    consequent: ExpressionStatement[13,16]
      expression: CallExpression[13,16]
        callee: Identifier[13,14] name="g"
```

## prints {"mode":"beautify"}: code

```
if (0 !== (x & 4)) g();
```

## prints {"mode":"minify"}: code

```
if(0!==(x&4))g();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x&4&&g();
```

## prints {"mode":"copy"}: code

```
if(0!==(x&4))g()
```
