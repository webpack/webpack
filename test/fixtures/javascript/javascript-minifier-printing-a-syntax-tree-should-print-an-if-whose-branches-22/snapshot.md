## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] if[20,22] ([22,23] name[23,24] )[24,25] name[25,26] =[26,27] ([27,28] class[28,33] {[33,34] }[34,35] )[35,36] .[36,37] name[37,38] ;[38,39] else[39,43] name[44,45] =[45,46] ([46,47] class[47,52] {[52,53] }[53,54] )[54,55] .[55,56] name[56,57] ;[57,58] return[58,64] name[65,66] }[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,67]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: IfStatement[20,58]
        test: Identifier[23,24] name="v"
        consequent: ExpressionStatement[25,39]
          expression: AssignmentExpression[25,38] operator="="
            left: Identifier[25,26] name="x"
            right: MemberExpression[27,38]
              object: ClassExpression[28,35]
                body: ClassBody[33,35]
              property: Identifier[37,38] name="a"
        alternate: ExpressionStatement[44,58]
          expression: AssignmentExpression[44,57] operator="="
            left: Identifier[44,45] name="x"
            right: MemberExpression[46,57]
              object: ClassExpression[47,54]
                body: ClassBody[52,54]
              property: Identifier[56,57] name="a"
      body[2]: ReturnStatement[58,66]
        argument: Identifier[65,66] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(v) {
  var x;
  if (v) x = class {}.a; else x = class {}.a;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(v){var x;if(v)x=class{}.a;else x=class{}.a;return x}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(v){var x;return x=class{}.a,x}
```

## prints {"mode":"copy"}: code

```
function f(v){var x;if(v)x=(class{}).a;else x=(class{}).a;return x}
```
