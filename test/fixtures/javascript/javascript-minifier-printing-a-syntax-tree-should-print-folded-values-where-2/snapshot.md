## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,11|9,10]=/1/ ;[11,12] name[13,14] .[14,15] name[15,19] ([19,20] num[20,21] )[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: Literal[8,11] raw="/1/"
  body[1]: ExpressionStatement[13,23]
    expression: CallExpression[13,22]
      callee: MemberExpression[13,19]
        object: Identifier[13,14] name="a"
        property: Identifier[15,19] name="test"
      arguments: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a = /1/;
a.test(1);
```

## prints {"mode":"minify"}: code

```
var a=/1/;a.test(1);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
/1/.test(1);
```

## prints {"mode":"copy"}: code

```
var a = /1/; a.test(1);
```
