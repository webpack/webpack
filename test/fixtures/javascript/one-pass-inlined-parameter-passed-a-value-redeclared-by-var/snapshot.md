## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] name[22,23] )[23,24] {[25,26] var[28,31] name[32,41] =[42,43] name[44,45] ++/--[45,47] ;[47,48] var[50,53] name[54,55] =[56,57] !/~[58,59] num[59,60] ;[60,61] }[62,63] name[64,65] ([65,66] +/-[66,67] num[67,68] )[68,69] ;[69,70] name[71,78] .[78,79] name[79,82] ([82,83] name[83,84] )[84,85] ;[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="script"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,63]
    id: Identifier[20,21] name="f"
    params: Identifier[22,23] name="b"
    body: BlockStatement[25,63]
      body[0]: VariableDeclaration[28,48] kind="var"
        declarations: VariableDeclarator[32,47]
          id: Identifier[32,41] name="arguments"
          init: UpdateExpression[44,47] operator="++"
            argument: Identifier[44,45] name="a"
      body[1]: VariableDeclaration[50,61] kind="var"
        declarations: VariableDeclarator[54,60]
          id: Identifier[54,55] name="b"
          init: UnaryExpression[58,60] prefix operator="!"
            argument: Literal[59,60] value=0 raw="0"
  body[2]: ExpressionStatement[64,70]
    expression: CallExpression[64,69]
      callee: Identifier[64,65] name="f"
      arguments: UnaryExpression[66,68] prefix operator="-"
        argument: Literal[67,68] value=3 raw="3"
  body[3]: ExpressionStatement[71,86]
    expression: CallExpression[71,85]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments: Identifier[83,84] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (3:5)
```

## prints {"mode":"minify","compress":{},"mangle":false,"toplevel":true}: code

```
var a=0;a++;var b=!0;console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":true,"toplevel":true}: code

```
var a=0;a++;var n=!0;console.log(a);
```
