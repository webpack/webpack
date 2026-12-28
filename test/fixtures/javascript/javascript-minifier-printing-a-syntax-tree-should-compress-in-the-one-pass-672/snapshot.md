## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] name[14,18] ,[18,19] name[19,20] )[20,21] ;[21,22] function[22,30] name[31,32] ([32,33] name[33,34] =[34,35] name[35,41] )[41,42] {[42,43] }[43,44] var[44,47] name[48,49] =[49,50] name[50,56] ;[56,57] name[57,58] =[58,59] [[59,60] name[60,64] .[64,65] name[65,68] ([68,69] +/-[69,70] num[70,71] )[71,72] ,[72,73] name[73,79] .[79,80] name[80,85] ([85,86] num[86,87] )[87,88] ,[88,89] string[89,92|90,91]="a" .[92,93] name[93,99] ([99,100] string[100,103|101,102]="b" )[103,104] ][104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="assign"
      arguments[0]: Identifier[14,18] name="Math"
      arguments[1]: Identifier[19,20] name="o"
  body[1]: FunctionDeclaration[22,44]
    id: Identifier[31,32] name="q"
    params: AssignmentPattern[33,41]
      left: Identifier[33,34] name="a"
      right: Identifier[35,41] name="Number"
    body: BlockStatement[42,44]
  body[2]: VariableDeclaration[44,57] kind="var"
    declarations: VariableDeclarator[48,56]
      id: Identifier[48,49] name="s"
      init: Identifier[50,56] name="String"
  body[3]: ExpressionStatement[57,105]
    expression: AssignmentExpression[57,105] operator="="
      left: Identifier[57,58] name="x"
      right: ArrayExpression[59,105]
        elements[0]: CallExpression[60,72]
          callee: MemberExpression[60,68]
            object: Identifier[60,64] name="Math"
            property: Identifier[65,68] name="abs"
          arguments: UnaryExpression[69,71] prefix operator="-"
            argument: Literal[70,71] value=1 raw="1"
        elements[1]: CallExpression[73,88]
          callee: MemberExpression[73,85]
            object: Identifier[73,79] name="Number"
            property: Identifier[80,85] name="isNaN"
          arguments: Literal[86,87] value=1 raw="1"
        elements[2]: CallExpression[89,104]
          callee: MemberExpression[89,99]
            object: Literal[89,92] value="a" raw="\"a\""
            property: Identifier[93,99] name="concat"
          arguments: Literal[100,103] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
Object.assign(Math, o);
function q(a = Number) {}
var s = String;
x = [Math.abs(-1), Number.isNaN(1), "a".concat("b")];
```

## prints {"mode":"minify"}: code

```
Object.assign(Math,o);function q(a=Number){}var s=String;x=[Math.abs(-1),Number.isNaN(1),"a".concat("b")];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object.assign(Math,o);function q(a=Number){}var s=String;x=[Math.abs(-1),Number.isNaN(1),"a".concat("b")];
```

## prints {"mode":"copy"}: code

```
Object.assign(Math,o);function q(a=Number){}var s=String;x=[Math.abs(-1),Number.isNaN(1),"a".concat("b")]
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"nativeAliasData"}}: code

```
Object.assign(Math,o),x=[Math.abs(-1),Number.isNaN(1),"ab"];
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"nativeAliasData"}}: check

```
{"profiles":48,"actualScript":19,"actualModule":29,"recovered":true,"originalExecuted":false}
```
