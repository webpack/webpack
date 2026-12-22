## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] name[18,19] =[19,20] ([20,21] name[21,22] ?[22,23] name[23,24] ([24,25] string[25,31|26,30]="aaaa" ,[31,32] name[32,33] ,[33,34] name[34,35] ,[35,36] num[36,37] )[37,38] :[38,39] name[39,40] ([40,41] string[41,47|42,46]="bbbb" ,[47,48] name[48,49] ,[49,50] name[50,51] ,[51,52] num[52,53] )[53,54] )[54,55] `[55,56] template[56,57] `[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,59]
      body: ExpressionStatement[18,58]
        expression: AssignmentExpression[18,58] operator="="
          left: Identifier[18,19] name="x"
          right: TaggedTemplateExpression[20,58]
            tag: ConditionalExpression[21,54]
              test: Identifier[21,22] name="e"
              consequent: CallExpression[23,38]
                callee: Identifier[23,24] name="g"
                arguments[0]: Literal[25,31] value="aaaa" raw="\"aaaa\""
                arguments[1]: Identifier[32,33] name="e"
                arguments[2]: Identifier[34,35] name="t"
                arguments[3]: Literal[36,37] value=1 raw="1"
              alternate: CallExpression[39,54]
                callee: Identifier[39,40] name="g"
                arguments[0]: Literal[41,47] value="bbbb" raw="\"bbbb\""
                arguments[1]: Identifier[48,49] name="e"
                arguments[2]: Identifier[50,51] name="t"
                arguments[3]: Literal[52,53] value=1 raw="1"
            quasi: TemplateLiteral[55,58]
              quasis: TemplateElement[56,57] value={"raw":"q","cooked":"q"} tail
```

## prints {"mode":"beautify"}: code

```
function f(e, t, g) {
  x = (e ? g("aaaa", e, t, 1) : g("bbbb", e, t, 1))`q`;
}
```

## prints {"mode":"minify"}: code

```
function f(e,t,g){x=(e?g("aaaa",e,t,1):g("bbbb",e,t,1))`q`}
```

## prints {"mode":"copy"}: code

```
function f(e,t,g){x=(e?g("aaaa",e,t,1):g("bbbb",e,t,1))`q`}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t,g){x=(e?g("aaaa",e,t,1):g("bbbb",e,t,1))`q`}
```
