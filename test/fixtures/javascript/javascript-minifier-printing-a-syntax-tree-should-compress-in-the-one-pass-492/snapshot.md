## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ([15,16] ([16,17] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ,[22,23] name[23,24] )[24,25] )[25,26] ;[26,27] return[27,33] ([33,34] name[34,35] =[35,36] name[36,37] ([37,38] )[38,39] ,[39,40] name[40,41] )[41,42] .[42,43] name[43,44] +/-[44,45] ([45,46] name[46,47] =[47,48] name[48,49] ([49,50] )[50,51] ,[51,52] name[52,53] )[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,55]
      body[0]: ExpressionStatement[14,27]
        expression: CallExpression[14,26]
          callee: Identifier[14,15] name="g"
          arguments: SequenceExpression[17,24]
            expressions[0]: AssignmentExpression[17,22] operator="="
              left: Identifier[17,18] name="a"
              right: CallExpression[19,22]
                callee: Identifier[19,20] name="x"
            expressions[1]: Identifier[23,24] name="a"
      body[1]: ReturnStatement[27,54]
        argument: BinaryExpression[33,54] operator="+"
          left: MemberExpression[33,44]
            object: SequenceExpression[34,41]
              expressions[0]: AssignmentExpression[34,39] operator="="
                left: Identifier[34,35] name="a"
                right: CallExpression[36,39]
                  callee: Identifier[36,37] name="y"
              expressions[1]: Identifier[40,41] name="a"
            property: Identifier[43,44] name="b"
          right: SequenceExpression[46,53]
            expressions[0]: AssignmentExpression[46,51] operator="="
              left: Identifier[46,47] name="a"
              right: CallExpression[48,51]
                callee: Identifier[48,49] name="z"
            expressions[1]: Identifier[52,53] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  g((a = x(), a));
  return (a = y(), a).b + (a = z(), a);
}
```

## prints {"mode":"minify"}: code

```
function f(a){g((a=x(),a));return(a=y(),a).b+(a=z(),a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return g(a=x()),(a=y()).b+(a=z())}
```

## prints {"mode":"copy"}: code

```
function f(a){g((a=x(),a));return(a=y(),a).b+(a=z(),a)}
```
