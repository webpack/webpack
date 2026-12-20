## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] return[17,23] !/~[24,25] name[25,29] ||[29,31] ([31,32] name[32,39] .[39,40] name[40,43] ([43,44] string[44,49|45,48]="run" )[49,50] ,[50,51] num[51,52] )[52,53] }[53,54] name[54,61] .[61,62] name[62,66] =[66,67] name[67,68] ;[68,69] name[69,76] .[76,77] name[77,80] ([80,81] name[81,82] ([82,83] false[83,88] )[88,89] ,[89,90] name[90,91] ([91,92] true[92,96] )[96,97] )[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="flag"
    body: BlockStatement[16,54]
      body: ReturnStatement[17,53]
        argument: LogicalExpression[24,53] operator="||"
          left: UnaryExpression[24,29] prefix operator="!"
            argument: Identifier[25,29] name="flag"
          right: SequenceExpression[32,52]
            expressions[0]: CallExpression[32,50]
              callee: MemberExpression[32,43]
                object: Identifier[32,39] name="console"
                property: Identifier[40,43] name="log"
              arguments: Literal[44,49] value="run" raw="'run'"
            expressions[1]: Literal[51,52] value=7 raw="7"
  body[1]: ExpressionStatement[54,69]
    expression: AssignmentExpression[54,68] operator="="
      left: MemberExpression[54,66]
        object: Identifier[54,61] name="console"
        property: Identifier[62,66] name="keep"
      right: Identifier[67,68] name="f"
  body[2]: ExpressionStatement[69,98]
    expression: CallExpression[69,98]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments[0]: CallExpression[81,89]
        callee: Identifier[81,82] name="f"
        arguments: Literal[83,88] value=false raw="false"
      arguments[1]: CallExpression[90,97]
        callee: Identifier[90,91] name="f"
        arguments: Literal[92,96] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function f(flag) {
  return !flag || (console.log("run"), 7);
}
console.keep = f;
console.log(f(false), f(true));
```

## prints {"mode":"minify"}: code

```
function f(flag){return!flag||(console.log("run"),7)}console.keep=f;console.log(f(false),f(true));
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(flag){return!flag||(console.log(`run`),7)}console.keep=f,console.log(f(!1),f(!0));
```

## prints {"mode":"copy"}: code

```
function f(flag){return !flag||(console.log('run'),7)}console.keep=f;console.log(f(false),f(true))

```
