## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] function[9,17] name[18,25] ([25,26] name[26,30] ,[30,31] name[32,36] )[36,37] {[38,39] name[40,43] name[44,45] =[46,47] name[48,51] ;[51,52] name[53,56] name[57,58] =[59,60] {[61,62] name[62,69] ([69,70] )[70,71] {[72,73] name[74,75] =[76,77] num[78,79] }[80,81] }[81,82] ;[82,83] name[84,87] name[88,89] =[90,91] name[92,93] ;[93,94] return[95,101] [[102,103] name[103,104] ==/!=/===/!==[105,107] num[108,109] ,[109,110] name[111,112] ][112,113] }[113,114] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: FunctionDeclaration[9,114]
    id: Identifier[18,25] name="wrapper"
    params[0]: Identifier[26,30] name="arg0"
    params[1]: Identifier[32,36] name="arg1"
    body: BlockStatement[38,114]
      body[0]: VariableDeclaration[40,52] kind="let"
        declarations: VariableDeclarator[44,51]
          id: Identifier[44,45] name="x"
          init: Identifier[48,51] name="foo"
      body[1]: VariableDeclaration[53,83] kind="let"
        declarations: VariableDeclarator[57,82]
          id: Identifier[57,58] name="y"
          init: ObjectExpression[61,82]
            properties: Property[62,81] method kind="init"
              key: Identifier[62,69] name="valueOf"
              value: FunctionExpression[69,81]
                body: BlockStatement[72,81]
                  body: ExpressionStatement[74,79]
                    expression: AssignmentExpression[74,79] operator="="
                      left: Identifier[74,75] name="x"
                      right: Literal[78,79] value=1 raw="1"
      body[2]: VariableDeclaration[84,94] kind="let"
        declarations: VariableDeclarator[88,93]
          id: Identifier[88,89] name="z"
          init: Identifier[92,93] name="x"
      body[3]: ReturnStatement[95,113]
        argument: ArrayExpression[102,113]
          elements[0]: BinaryExpression[103,109] operator="=="
            left: Identifier[103,104] name="y"
            right: Literal[108,109] value=1 raw="1"
          elements[1]: Identifier[111,112] name="z"
```

## prints {"mode":"beautify"}: code

```
var foo;
function wrapper(arg0, arg1) {
  let x = foo;
  let y = {
    valueOf() {
      x = 1;
    },
  };
  let z = x;
  return [y == 1, z];
}
```

## prints {"mode":"minify"}: code

```
var foo;function wrapper(arg0,arg1){let x=foo;let y={valueOf(){x=1}};let z=x;return[y==1,z]}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
var foo;function wrapper(e,o){let t=foo;return[{valueOf(){}}==1,t]}
```

## prints {"mode":"copy"}: code

```
var foo; function wrapper(arg0, arg1) { let x = foo; let y = {valueOf() { x = 1 }}; let z = x; return [y == 1, z]}
```
