## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] name[13,18] )[18,19] =>[20,22] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ;[41,42] var[43,46] name[47,48] ;[48,49] ([50,51] name[51,52] =[53,54] [[55,56] num[56,57] ,[57,58] num[59,60] ][60,61] [[61,62] num[62,63] ][63,64] )[64,65] ==/!=/===/!==[66,68] null[69,73] &&[74,76] name[77,78] .[78,79] name[79,87] ([87,88] name[88,91] ([91,92] string[92,98|93,97]="read" )[98,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,9] name="log"
      init: ArrowFunctionExpression[12,41] expression
        params: Identifier[13,18] name="value"
        body: CallExpression[23,41]
          callee: MemberExpression[23,34]
            object: Identifier[23,30] name="console"
            property: Identifier[31,34] name="log"
          arguments: Identifier[35,40] name="value"
  body[1]: VariableDeclaration[43,49] kind="var"
    declarations: VariableDeclarator[47,48]
      id: Identifier[47,48] name="a"
  body[2]: ExpressionStatement[50,101]
    expression: LogicalExpression[50,100] operator="&&"
      left: BinaryExpression[50,73] operator="!="
        left: AssignmentExpression[51,64] operator="="
          left: Identifier[51,52] name="a"
          right: MemberExpression[55,64] computed
            object: ArrayExpression[55,61]
              elements[0]: Literal[56,57] value=1 raw="1"
              elements[1]: Literal[59,60] value=0 raw="0"
            property: Literal[62,63] value=1 raw="1"
        right: Literal[69,73] raw="null"
      right: CallExpression[77,100]
        callee: MemberExpression[77,87]
          object: Identifier[77,78] name="a"
          property: Identifier[79,87] name="toString"
        arguments: CallExpression[88,99]
          callee: Identifier[88,91] name="log"
          arguments: Literal[92,98] value="read" raw="\"read\""
```

## prints {"mode":"beautify"}: code

```
const log = (value) => console.log(value);
var a;
(a = [1, 0][1]) != null && a.toString(log("read"));
```

## prints {"mode":"minify"}: code

```
const log=value=>console.log(value);var a;(a=[1,0][1])!=null&&a.toString(log("read"));
```

## prints {"mode":"minify","compress":{"ecma":2026},"mangle":true,"module":true,"ecma":2026}: code

```
(0).toString(console.log(`read`));
```

## prints {"mode":"copy"}: code

```
const log = (value) => console.log(value);
var a;
(a = [1, 0][1]) != null && a.toString(log("read"));

```
