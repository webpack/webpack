## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[1,3] name[3,4] ;[4,5] name[5,6] ([6,7] )[7,8] ==/!=/===/!==[8,10] name[10,11] ;[11,12] name[12,13] ([13,14] )[14,15] </>/<=/>=[15,16] name[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: BinaryExpression[0,4] operator="=="
      left: Identifier[0,1] name="a"
      right: Identifier[3,4] name="b"
  body[1]: ExpressionStatement[5,12]
    expression: BinaryExpression[5,11] operator="!="
      left: CallExpression[5,8]
        callee: Identifier[5,6] name="c"
      right: Identifier[10,11] name="d"
  body[2]: ExpressionStatement[12,18]
    expression: BinaryExpression[12,17] operator="<"
      left: CallExpression[12,15]
        callee: Identifier[12,13] name="a"
      right: Identifier[16,17] name="b"
```

## prints {"mode":"beautify"}: code

```
a == b;
c() != d;
a() < b;
```

## prints {"mode":"minify"}: code

```
a==b;c()!=d;a()<b;
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
a==b,c()!=d,a()<b;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a==b,c()!=d,a()<b;
```

## prints {"mode":"minify","compress":{"unsafe":true,"pure_conversions":false},"mangle":false}: code

```
a==b,c()!=d,a()<b;
```

## prints {"mode":"copy"}: code

```
a==b;c()!=d;a()<b;
```
