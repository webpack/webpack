## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] &&[17,19] ([19,20] name[20,21] ?[21,22] name[22,29] .[29,30] name[30,35] ([35,36] string[36,39|37,38]="a" ,[39,40] name[40,41] )[41,42] :[42,43] name[43,50] .[50,51] name[51,56] ([56,57] string[57,60|58,59]="b" ,[60,61] name[61,62] )[62,63] )[63,64] }[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,65]
      body: ExpressionStatement[16,64]
        expression: LogicalExpression[16,64] operator="&&"
          left: Identifier[16,17] name="t"
          right: ConditionalExpression[20,63]
            test: Identifier[20,21] name="e"
            consequent: CallExpression[22,42]
              callee: MemberExpression[22,35]
                object: Identifier[22,29] name="console"
                property: Identifier[30,35] name="error"
              arguments[0]: Literal[36,39] value="a" raw="\"a\""
              arguments[1]: Identifier[40,41] name="e"
            alternate: CallExpression[43,63]
              callee: MemberExpression[43,56]
                object: Identifier[43,50] name="console"
                property: Identifier[51,56] name="error"
              arguments[0]: Literal[57,60] value="b" raw="\"b\""
              arguments[1]: Identifier[61,62] name="e"
```

## prints {"mode":"beautify"}: code

```
function f(e, t) {
  t && (e ? console.error("a", e) : console.error("b", e));
}
```

## prints {"mode":"minify"}: code

```
function f(e,t){t&&(e?console.error("a",e):console.error("b",e))}
```

## prints {"mode":"copy"}: code

```
function f(e,t){t&&(e?console.error("a",e):console.error("b",e))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t){t&&console.error(e?"a":"b",e)}
```
