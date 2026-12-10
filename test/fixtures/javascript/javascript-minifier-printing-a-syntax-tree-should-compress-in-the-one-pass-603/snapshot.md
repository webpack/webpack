## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] var[17,20] name[21,22] =[22,23] num[23,25] ;[25,26] name[26,30] ==/!=/===/!==[30,32] null[32,36] &&[36,38] name[38,42] ([42,43] string[43,49|44,48]="v=43" )[49,50] ;[50,51] name[51,52] =[52,53] name[53,57] ==/!=/===/!==[57,59] null[59,63] ?[63,64] name[64,68] ([68,69] string[69,72|70,71]="v" )[72,73] :[73,74] void[74,78] num[79,80] ;[80,81] return[81,87] name[88,89] }[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="script"
  body: FunctionDeclaration[0,90]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="eval"
    body: BlockStatement[16,90]
      body[0]: VariableDeclaration[17,26] kind="var"
        declarations: VariableDeclarator[21,25]
          id: Identifier[21,22] name="v"
          init: Literal[23,25] value=42 raw="42"
      body[1]: ExpressionStatement[26,51]
        expression: LogicalExpression[26,50] operator="&&"
          left: BinaryExpression[26,36] operator="!="
            left: Identifier[26,30] name="eval"
            right: Literal[32,36] raw="null"
          right: CallExpression[38,50]
            callee: Identifier[38,42] name="eval"
            arguments: Literal[43,49] value="v=43" raw="\"v=43\""
      body[2]: ExpressionStatement[51,81]
        expression: AssignmentExpression[51,80] operator="="
          left: Identifier[51,52] name="x"
          right: ConditionalExpression[53,80]
            test: BinaryExpression[53,63] operator="!="
              left: Identifier[53,57] name="eval"
              right: Literal[59,63] raw="null"
            consequent: CallExpression[64,73]
              callee: Identifier[64,68] name="eval"
              arguments: Literal[69,72] value="v" raw="\"v\""
            alternate: UnaryExpression[74,80] prefix operator="void"
              argument: Literal[79,80] value=0 raw="0"
      body[3]: ReturnStatement[81,89]
        argument: Identifier[88,89] name="v"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:11)
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function f(eval){var v=42;return eval!=null&&eval(`v=43`),x=eval!=null?eval(`v`):void 0,v}
```
