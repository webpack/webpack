## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([7,8] name[8,9] )[9,10] =[11,12] {[13,14] }[14,15] ;[15,16] ([17,18] name[18,19] .[19,20] name[20,21] )[21,22] =[23,24] {[25,26] }[26,27] ;[27,28] ([29,30] name[30,31] [[31,32] string[32,35|33,34]="c" ][35,36] )[36,37] =[38,39] {[40,41] }[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,16]
    expression: AssignmentExpression[7,15] operator="="
      left: Identifier[8,9] name="a"
      right: ObjectExpression[13,15]
  body[2]: ExpressionStatement[17,28]
    expression: AssignmentExpression[17,27] operator="="
      left: MemberExpression[18,21]
        object: Identifier[18,19] name="a"
        property: Identifier[20,21] name="b"
      right: ObjectExpression[25,27]
  body[3]: ExpressionStatement[29,43]
    expression: AssignmentExpression[29,42] operator="="
      left: MemberExpression[30,36] computed
        object: Identifier[30,31] name="a"
        property: Literal[32,35] value="c" raw="'c'"
      right: ObjectExpression[40,42]
```

## prints {"mode":"beautify"}: code

```
var a;
a = {};
a.b = {};
a["c"] = {};
```

## prints {"mode":"minify"}: code

```
var a;a={};a.b={};a["c"]={};
```

## prints {"mode":"copy"}: code

```
var a;
(a) = {};
(a.b) = {};
(a['c']) = {};

```
