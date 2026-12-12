## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[6,7] ;[7,8] name[8,9] =[9,10] [[10,11] typeof[11,17] [[17,18] ][18,19] ,[19,20] typeof[20,26] {[26,27] }[27,28] ,[28,29] typeof[29,35] ([35,36] name[36,37] ==/!=/===/!==[37,40] name[40,41] )[41,42] ,[42,43] typeof[43,49] !/~[49,50] name[50,51] ,[51,52] typeof[52,58] class[59,64] {[64,65] }[65,66] ,[66,67] typeof[67,73] {[73,74] name[74,75] :[75,76] name[76,77] ([77,78] )[78,79] }[79,80] ,[80,81] typeof[81,87] ([87,88] name[88,89] =[89,90] name[90,91] ==/!=/===/!==[91,94] num[94,95] )[95,96] ][96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,7]
      id: Identifier[6,7] name="b"
  body[1]: ExpressionStatement[8,97]
    expression: AssignmentExpression[8,97] operator="="
      left: Identifier[8,9] name="x"
      right: ArrayExpression[10,97]
        elements[0]: UnaryExpression[11,19] prefix operator="typeof"
          argument: ArrayExpression[17,19]
        elements[1]: UnaryExpression[20,28] prefix operator="typeof"
          argument: ObjectExpression[26,28]
        elements[2]: UnaryExpression[29,42] prefix operator="typeof"
          argument: BinaryExpression[36,41] operator="==="
            left: Identifier[36,37] name="a"
            right: Identifier[40,41] name="b"
        elements[3]: UnaryExpression[43,51] prefix operator="typeof"
          argument: UnaryExpression[49,51] prefix operator="!"
            argument: Identifier[50,51] name="a"
        elements[4]: UnaryExpression[52,66] prefix operator="typeof"
          argument: ClassExpression[59,66]
            body: ClassBody[64,66]
        elements[5]: UnaryExpression[67,80] prefix operator="typeof"
          argument: ObjectExpression[73,80]
            properties: Property[74,79] kind="init"
              key: Identifier[74,75] name="a"
              value: CallExpression[76,79]
                callee: Identifier[76,77] name="f"
        elements[6]: UnaryExpression[81,96] prefix operator="typeof"
          argument: AssignmentExpression[88,95] operator="="
            left: Identifier[88,89] name="a"
            right: BinaryExpression[90,95] operator="==="
              left: Identifier[90,91] name="b"
              right: Literal[94,95] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a, b;
x =
  [
    typeof [],
    typeof {},
    typeof (a === b),
    typeof !a,
    typeof class {},
    typeof { a: f() },
    typeof (a = b === 1)
  ];
```

## prints {"mode":"minify"}: code

```
var a,b;x=[typeof[],typeof{},typeof(a===b),typeof!a,typeof class{},typeof{a:f()},typeof(a=b===1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var a,b;x=["object","object","boolean",typeof!a,"function",typeof{a:f()},typeof(a=b===1)];
```

## prints {"mode":"copy"}: code

```
var a,b;x=[typeof[],typeof{},typeof(a===b),typeof!a,typeof class{},typeof{a:f()},typeof(a=b===1)]

```
