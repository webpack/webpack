## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([7,8] name[8,9] =[10,11] name[12,14] )[14,15] ==/!=/===/!==[16,18] null[19,23] ?[24,25] name[26,27] :[28,29] name[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,31]
    expression: ConditionalExpression[7,31]
      test: BinaryExpression[7,23] operator="!="
        left: AssignmentExpression[8,14] operator="="
          left: Identifier[8,9] name="a"
          right: Identifier[12,14] name="_a"
        right: Literal[19,23] raw="null"
      consequent: Identifier[26,27] name="a"
      alternate: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
var a;
(a = _a) != null ? a : b;
```

## prints {"mode":"minify"}: code

```
var a;(a=_a)!=null?a:b;
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
var a;(a=_a)??b;
```

## prints {"mode":"copy"}: code

```
var a; (a = _a) != null ? a : b

```
