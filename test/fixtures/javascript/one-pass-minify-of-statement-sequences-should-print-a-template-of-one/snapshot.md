## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] num[10,11] ,[11,12] name[12,13] =[13,14] `[14,15] template[15,15] ${[15,17] name[17,18] }[18,19] template[19,19] `[19,20] ,[20,21] name[21,22] =[22,23] [[23,24] `[24,25] template[25,25] ${[25,27] name[27,28] *[28,29] name[29,30] }[30,31] template[31,31] `[31,32] ,[32,33] `[33,34] template[34,34] ${[34,36] name[36,37] +/-[37,38] name[38,39] }[39,40] template[40,40] `[40,41] ][41,42] ;[42,43] name[43,50] .[50,51] name[51,54] ([54,55] name[55,56] ,[56,57] name[57,58] ,[58,59] `[59,60] template[60,60] ${[60,62] name[62,63] }[63,64] template[64,64] `[64,65] .[65,66] name[66,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,11]
      id: Identifier[8,9] name="y"
      init: Literal[10,11] value=2 raw="2"
    declarations[2]: VariableDeclarator[12,20]
      id: Identifier[12,13] name="a"
      init: TemplateLiteral[14,20]
        quasis[0]: TemplateElement[15,15] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[19,19] value={"raw":"","cooked":""} tail
        expressions: Identifier[17,18] name="x"
    declarations[3]: VariableDeclarator[21,42]
      id: Identifier[21,22] name="b"
      init: ArrayExpression[23,42]
        elements[0]: TemplateLiteral[24,32]
          quasis[0]: TemplateElement[25,25] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
          expressions: BinaryExpression[27,30] operator="*"
            left: Identifier[27,28] name="x"
            right: Identifier[29,30] name="y"
        elements[1]: TemplateLiteral[33,41]
          quasis[0]: TemplateElement[34,34] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[40,40] value={"raw":"","cooked":""} tail
          expressions: BinaryExpression[36,39] operator="+"
            left: Identifier[36,37] name="x"
            right: Identifier[38,39] name="y"
  body[1]: ExpressionStatement[43,73]
    expression: CallExpression[43,73]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments[0]: Identifier[55,56] name="a"
      arguments[1]: Identifier[57,58] name="b"
      arguments[2]: MemberExpression[59,72]
        object: TemplateLiteral[59,65]
          quasis[0]: TemplateElement[60,60] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[64,64] value={"raw":"","cooked":""} tail
          expressions: Identifier[62,63] name="x"
        property: Identifier[66,72] name="length"
```

## prints {"mode":"beautify"}: code

```
var x = 1, y = 2, a = `${x}`, b = [`${x * y}`, `${x + y}`];
console.log(a, b, `${x}`.length);
```

## prints {"mode":"minify"}: code

```
var x=1,y=2,a=`${x}`,b=[`${x*y}`,`${x+y}`];console.log(a,b,`${x}`.length);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var x=1,y=2,a=""+x,b=[""+x*y,`${x+y}`];console.log(a,b,`${x}`.length);
```

## prints {"mode":"copy"}: code

```
var x=1,y=2,a=`${x}`,b=[`${x*y}`,`${x+y}`];console.log(a,b,`${x}`.length)
```
