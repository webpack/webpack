## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] string[4,8|5,7]="a$" .[8,9] name[9,15] ([15,16] string[16,21|17,20]="{b}" ,[21,22] name[22,23] )[23,24] :[24,25] num[25,26] ;[26,27] name[27,28] =[28,29] name[29,30] ?[30,31] string[31,35|32,34]="\u0000" .[35,36] name[36,42] ([42,43] num[43,44] ,[44,45] name[45,46] )[46,47] :[47,48] num[48,49] ;[49,50] name[50,51] =[51,52] name[52,53] ?[53,54] string[54,58|55,57]="a$" .[58,59] name[59,65] ([65,66] string[66,68|67,67]="" ,[68,69] string[69,74|70,73]="{b}" ,[74,75] name[75,76] )[76,77] :[77,78] num[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,26]
        test: Identifier[2,3] name="y"
        consequent: CallExpression[4,24]
          callee: MemberExpression[4,15]
            object: Literal[4,8] value="a$" raw="\"a$\""
            property: Identifier[9,15] name="concat"
          arguments[0]: Literal[16,21] value="{b}" raw="\"{b}\""
          arguments[1]: Identifier[22,23] name="z"
        alternate: Literal[25,26] value=0 raw="0"
  body[1]: ExpressionStatement[27,50]
    expression: AssignmentExpression[27,49] operator="="
      left: Identifier[27,28] name="x"
      right: ConditionalExpression[29,49]
        test: Identifier[29,30] name="y"
        consequent: CallExpression[31,47]
          callee: MemberExpression[31,42]
            object: Literal[31,35] value="\u0000" raw="\"\\0\""
            property: Identifier[36,42] name="concat"
          arguments[0]: Literal[43,44] value=1 raw="1"
          arguments[1]: Identifier[45,46] name="z"
        alternate: Literal[48,49] value=0 raw="0"
  body[2]: ExpressionStatement[50,79]
    expression: AssignmentExpression[50,79] operator="="
      left: Identifier[50,51] name="x"
      right: ConditionalExpression[52,79]
        test: Identifier[52,53] name="y"
        consequent: CallExpression[54,77]
          callee: MemberExpression[54,65]
            object: Literal[54,58] value="a$" raw="\"a$\""
            property: Identifier[59,65] name="concat"
          arguments[0]: Literal[66,68] raw="\"\""
          arguments[1]: Literal[69,74] value="{b}" raw="\"{b}\""
          arguments[2]: Identifier[75,76] name="z"
        alternate: Literal[78,79] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
x = y ? "a$".concat("{b}", z) : 0;
x = y ? "\0".concat(1, z) : 0;
x = y ? "a$".concat("", "{b}", z) : 0;
```

## prints {"mode":"minify"}: code

```
x=y?"a$".concat("{b}",z):0;x=y?"\0".concat(1,z):0;x=y?"a$".concat("","{b}",z):0;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2020}: code

```
x=y?"a$".concat("{b}",z):0,x=y?"\0".concat(1,z):0,x=y?"a$".concat("","{b}",z):0;
```

## prints {"mode":"copy"}: code

```
x=y?"a$".concat("{b}",z):0;x=y?"\0".concat(1,z):0;x=y?"a$".concat("","{b}",z):0
```
