## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] name[18,19] =[19,20] new[20,23] ([24,25] name[25,26] ?[26,27] name[27,28] ([28,29] string[29,35|30,34]="aaaa" ,[35,36] name[36,37] ,[37,38] name[38,39] ,[39,40] num[40,41] )[41,42] :[42,43] name[43,44] ([44,45] string[45,51|46,50]="bbbb" ,[51,52] name[52,53] ,[53,54] name[54,55] ,[55,56] num[56,57] )[57,58] )[58,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,60]
      body: ExpressionStatement[18,59]
        expression: AssignmentExpression[18,59] operator="="
          left: Identifier[18,19] name="x"
          right: NewExpression[20,59]
            callee: ConditionalExpression[25,58]
              test: Identifier[25,26] name="e"
              consequent: CallExpression[27,42]
                callee: Identifier[27,28] name="g"
                arguments[0]: Literal[29,35] value="aaaa" raw="\"aaaa\""
                arguments[1]: Identifier[36,37] name="e"
                arguments[2]: Identifier[38,39] name="t"
                arguments[3]: Literal[40,41] value=1 raw="1"
              alternate: CallExpression[43,58]
                callee: Identifier[43,44] name="g"
                arguments[0]: Literal[45,51] value="bbbb" raw="\"bbbb\""
                arguments[1]: Identifier[52,53] name="e"
                arguments[2]: Identifier[54,55] name="t"
                arguments[3]: Literal[56,57] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(e, t, g) {
  x = new (e ? g("aaaa", e, t, 1) : g("bbbb", e, t, 1))();
}
```

## prints {"mode":"minify"}: code

```
function f(e,t,g){x=new(e?g("aaaa",e,t,1):g("bbbb",e,t,1))}
```

## prints {"mode":"copy"}: code

```
function f(e,t,g){x=new (e?g("aaaa",e,t,1):g("bbbb",e,t,1))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t,g){x=new(e?g("aaaa",e,t,1):g("bbbb",e,t,1))}
```
