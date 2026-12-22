## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] &&[17,19] ([19,20] name[20,21] ?[21,22] this[22,26] .[26,27] name[27,28] =[28,29] name[29,30] ([30,31] num[31,32] ,[32,33] name[33,34] ,[34,35] name[35,36] ,[36,37] string[37,41|38,40]="aa" )[41,42] :[42,43] this[43,47] .[47,48] name[48,49] =[49,50] name[50,51] ([51,52] num[52,53] ,[53,54] name[54,55] ,[55,56] name[56,57] ,[57,58] string[58,62|59,61]="aa" )[62,63] )[63,64] }[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="s"
    body: BlockStatement[15,65]
      body: ExpressionStatement[16,64]
        expression: LogicalExpression[16,64] operator="&&"
          left: Identifier[16,17] name="t"
          right: ConditionalExpression[20,63]
            test: Identifier[20,21] name="s"
            consequent: AssignmentExpression[22,42] operator="="
              left: MemberExpression[22,28]
                object: ThisExpression[22,26]
                property: Identifier[27,28] name="v"
              right: CallExpression[29,42]
                callee: Identifier[29,30] name="g"
                arguments[0]: Literal[31,32] value=1 raw="1"
                arguments[1]: Identifier[33,34] name="t"
                arguments[2]: Identifier[35,36] name="s"
                arguments[3]: Literal[37,41] value="aa" raw="\"aa\""
            alternate: AssignmentExpression[43,63] operator="="
              left: MemberExpression[43,49]
                object: ThisExpression[43,47]
                property: Identifier[48,49] name="v"
              right: CallExpression[50,63]
                callee: Identifier[50,51] name="g"
                arguments[0]: Literal[52,53] value=2 raw="2"
                arguments[1]: Identifier[54,55] name="t"
                arguments[2]: Identifier[56,57] name="s"
                arguments[3]: Literal[58,62] value="aa" raw="\"aa\""
```

## prints {"mode":"beautify"}: code

```
function f(t, s) {
  t && (s ? this.v = g(1, t, s, "aa") : this.v = g(2, t, s, "aa"));
}
```

## prints {"mode":"minify"}: code

```
function f(t,s){t&&(s?this.v=g(1,t,s,"aa"):this.v=g(2,t,s,"aa"))}
```

## prints {"mode":"copy"}: code

```
function f(t,s){t&&(s?this.v=g(1,t,s,"aa"):this.v=g(2,t,s,"aa"))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,s){t&&(s?this.v=g(1,t,s,"aa"):this.v=g(2,t,s,"aa"))}
```
