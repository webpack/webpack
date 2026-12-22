## tokenizes: tokens

```
var[0,3] name[4,8] ;[8,9] name[9,10] ([10,11] ([11,12] name[12,16] =[16,17] name[17,18] .[18,19] name[19,20] )[20,21] ==/!=/===/!==[21,23] null[23,27] ?[27,28] void[28,32] num[33,34] :[34,35] name[35,39] .[39,40] name[40,41] )[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="name"
  body[1]: ExpressionStatement[9,43]
    expression: CallExpression[9,42]
      callee: Identifier[9,10] name="g"
      arguments: ConditionalExpression[11,41]
        test: BinaryExpression[11,27] operator="=="
          left: AssignmentExpression[12,20] operator="="
            left: Identifier[12,16] name="name"
            right: MemberExpression[17,20]
              object: Identifier[17,18] name="a"
              property: Identifier[19,20] name="x"
          right: Literal[23,27] raw="null"
        consequent: UnaryExpression[28,34] prefix operator="void"
          argument: Literal[33,34] value=0 raw="0"
        alternate: MemberExpression[35,41]
          object: Identifier[35,39] name="name"
          property: Identifier[40,41] name="y"
```

## prints {"mode":"beautify"}: code

```
var name;
g((name = a.x) == null ? void 0 : name.y);
```

## prints {"mode":"minify"}: code

```
var name;g((name=a.x)==null?void 0:name.y);
```

## prints {"mode":"copy"}: code

```
var name;g((name=a.x)==null?void 0:name.y);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var name;g((name=a.x)==null?void 0:name.y);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false,"module":true}: code

```
g(a.x?.y);
```
