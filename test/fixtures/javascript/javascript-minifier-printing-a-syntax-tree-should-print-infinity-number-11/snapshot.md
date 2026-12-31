## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] if[18,20] ([21,22] name[22,23] ?[24,25] true[26,30] :[31,32] false[33,38] )[38,39] return[40,46] num[47,48] }[48,49] name[49,56] .[56,57] name[57,60] ([60,61] name[61,62] ([62,63] num[63,64] ,[64,65] num[65,66] ,[66,67] num[67,68] )[68,69] ,[69,70] name[70,71] ([71,72] num[72,73] ,[73,74] string[74,76|75,75]="" ,[76,77] null[77,81] )[81,82] ,[82,83] name[83,84] ([84,85] string[85,88|86,87]="1" ,[88,89] [[89,90] ][90,91] ,[91,92] {[92,93] }[93,94] )[94,95] )[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    params[2]: Identifier[15,16] name="d"
    body: BlockStatement[17,49]
      body: IfStatement[18,48]
        test: ConditionalExpression[22,38]
          test: Identifier[22,23] name="b"
          consequent: Literal[26,30] value=true raw="true"
          alternate: Literal[33,38] value=false raw="false"
        consequent: ReturnStatement[40,48]
          argument: Literal[47,48] value=1 raw="1"
  body[1]: ExpressionStatement[49,96]
    expression: CallExpression[49,96]
      callee: MemberExpression[49,60]
        object: Identifier[49,56] name="console"
        property: Identifier[57,60] name="log"
      arguments[0]: CallExpression[61,69]
        callee: Identifier[61,62] name="f"
        arguments[0]: Literal[63,64] value=1 raw="1"
        arguments[1]: Literal[65,66] value=2 raw="2"
        arguments[2]: Literal[67,68] value=3 raw="3"
      arguments[1]: CallExpression[70,82]
        callee: Identifier[70,71] name="f"
        arguments[0]: Literal[72,73] value=0 raw="0"
        arguments[1]: Literal[74,76] raw="''"
        arguments[2]: Literal[77,81] raw="null"
      arguments[2]: CallExpression[83,95]
        callee: Identifier[83,84] name="f"
        arguments[0]: Literal[85,88] value="1" raw="'1'"
        arguments[1]: ArrayExpression[89,91]
        arguments[2]: ObjectExpression[92,94]
```

## prints {"mode":"beautify"}: code

```
function f(b, c, d) {
  if (b ? true : false) return 1;
}
console.log(f(1, 2, 3), f(0, "", null), f("1", [], {}));
```

## prints {"mode":"minify"}: code

```
function f(b,c,d){if(b?true:false)return 1}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(f,l,n){if(f)return 1}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"copy"}: code

```
function f(b,c,d){if (b ? true : false) return 1}console.log(f(1,2,3),f(0,'',null),f('1',[],{}))
```
