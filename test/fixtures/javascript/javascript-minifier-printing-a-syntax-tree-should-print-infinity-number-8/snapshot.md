## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] name[25,26] ==/!=/===/!==[27,29] false[30,35] }[35,36] name[36,43] .[43,44] name[44,47] ([47,48] name[48,49] ([49,50] num[50,51] ,[51,52] num[52,53] ,[53,54] num[54,55] )[55,56] ,[56,57] name[57,58] ([58,59] num[59,60] ,[60,61] string[61,63|62,62]="" ,[63,64] null[64,68] )[68,69] ,[69,70] name[70,71] ([71,72] string[72,75|73,74]="1" ,[75,76] [[76,77] ][77,78] ,[78,79] {[79,80] }[80,81] )[81,82] )[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    params[2]: Identifier[15,16] name="d"
    body: BlockStatement[17,36]
      body: ReturnStatement[18,35]
        argument: BinaryExpression[25,35] operator="!="
          left: Identifier[25,26] name="b"
          right: Literal[30,35] value=false raw="false"
  body[1]: ExpressionStatement[36,83]
    expression: CallExpression[36,83]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments[0]: CallExpression[48,56]
        callee: Identifier[48,49] name="f"
        arguments[0]: Literal[50,51] value=1 raw="1"
        arguments[1]: Literal[52,53] value=2 raw="2"
        arguments[2]: Literal[54,55] value=3 raw="3"
      arguments[1]: CallExpression[57,69]
        callee: Identifier[57,58] name="f"
        arguments[0]: Literal[59,60] value=0 raw="0"
        arguments[1]: Literal[61,63] raw="''"
        arguments[2]: Literal[64,68] raw="null"
      arguments[2]: CallExpression[70,82]
        callee: Identifier[70,71] name="f"
        arguments[0]: Literal[72,75] value="1" raw="'1'"
        arguments[1]: ArrayExpression[76,78]
        arguments[2]: ObjectExpression[79,81]
```

## prints {"mode":"beautify"}: code

```
function f(b, c, d) {
  return b != false;
}
console.log(f(1, 2, 3), f(0, "", null), f("1", [], {}));
```

## prints {"mode":"minify"}: code

```
function f(b,c,d){return b!=false}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(f,l,n){return f!=0}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"copy"}: code

```
function f(b,c,d){return b != false}console.log(f(1,2,3),f(0,'',null),f('1',[],{}))
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0,!1,!0);
```
