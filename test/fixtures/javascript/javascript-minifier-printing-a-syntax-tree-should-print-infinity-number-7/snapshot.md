## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] name[25,26] ==/!=/===/!==[27,29] true[30,34] }[34,35] name[35,42] .[42,43] name[43,46] ([46,47] name[47,48] ([48,49] num[49,50] ,[50,51] num[51,52] ,[52,53] num[53,54] )[54,55] ,[55,56] name[56,57] ([57,58] num[58,59] ,[59,60] string[60,62|61,61]="" ,[62,63] null[63,67] )[67,68] ,[68,69] name[69,70] ([70,71] string[71,74|72,73]="1" ,[74,75] [[75,76] ][76,77] ,[77,78] {[78,79] }[79,80] )[80,81] )[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    params[2]: Identifier[15,16] name="d"
    body: BlockStatement[17,35]
      body: ReturnStatement[18,34]
        argument: BinaryExpression[25,34] operator="=="
          left: Identifier[25,26] name="b"
          right: Literal[30,34] value=true raw="true"
  body[1]: ExpressionStatement[35,82]
    expression: CallExpression[35,82]
      callee: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
      arguments[0]: CallExpression[47,55]
        callee: Identifier[47,48] name="f"
        arguments[0]: Literal[49,50] value=1 raw="1"
        arguments[1]: Literal[51,52] value=2 raw="2"
        arguments[2]: Literal[53,54] value=3 raw="3"
      arguments[1]: CallExpression[56,68]
        callee: Identifier[56,57] name="f"
        arguments[0]: Literal[58,59] value=0 raw="0"
        arguments[1]: Literal[60,62] raw="''"
        arguments[2]: Literal[63,67] raw="null"
      arguments[2]: CallExpression[69,81]
        callee: Identifier[69,70] name="f"
        arguments[0]: Literal[71,74] value="1" raw="'1'"
        arguments[1]: ArrayExpression[75,77]
        arguments[2]: ObjectExpression[78,80]
```

## prints {"mode":"beautify"}: code

```
function f(b, c, d) {
  return b == true;
}
console.log(f(1, 2, 3), f(0, "", null), f("1", [], {}));
```

## prints {"mode":"minify"}: code

```
function f(b,c,d){return b==true}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(f,n,l){return f==1}console.log(f(1,2,3),f(0,"",null),f("1",[],{}));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0,!1,!0);
```

## prints {"mode":"copy"}: code

```
function f(b,c,d){return b == true}console.log(f(1,2,3),f(0,'',null),f('1',[],{}))
```
