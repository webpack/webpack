## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] {[12,13] name[14,15] :[15,16] num[17,18] ,[18,19] name[20,21] :[21,22] num[23,24] }[25,26] ;[26,27] name[28,31] name[32,33] ,[33,34] name[35,36] ;[36,37] ([38,39] {[39,40] name[41,42] ,[42,43] name[44,45] }[46,47] =[48,49] name[50,53] )[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,9] name="obj"
      init: ObjectExpression[12,26]
        properties[0]: Property[14,18] kind="init"
          key: Identifier[14,15] name="a"
          value: Literal[17,18] value=1 raw="1"
        properties[1]: Property[20,24] kind="init"
          key: Identifier[20,21] name="b"
          value: Literal[23,24] value=2 raw="2"
  body[1]: VariableDeclaration[28,37] kind="let"
    declarations[0]: VariableDeclarator[32,33]
      id: Identifier[32,33] name="a"
    declarations[1]: VariableDeclarator[35,36]
      id: Identifier[35,36] name="b"
  body[2]: ExpressionStatement[38,55]
    expression: AssignmentExpression[39,53] operator="="
      left: ObjectPattern[39,47]
        properties[0]: Property[41,42] shorthand kind="init"
          key: Identifier[41,42] name="a"
          value: Identifier[41,42] name="a"
        properties[1]: Property[44,45] shorthand kind="init"
          key: Identifier[44,45] name="b"
          value: Identifier[44,45] name="b"
      right: Identifier[50,53] name="obj"
```

## prints {"mode":"beautify"}: code

```
const obj = { a: 1, b: 2 };
let a, b;
({ a, b } = obj);
```

## prints {"mode":"minify"}: code

```
const obj={a:1,b:2};let a,b;({a,b}=obj);
```
