## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] if[18,20] ([20,21] name[21,22] )[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] else[27,31] if[32,34] ([34,35] name[35,36] )[36,37] name[37,38] .[38,39] name[39,40] =[40,41] num[41,42] ;[42,43] else[43,47] name[48,49] .[49,50] name[50,51] =[51,52] num[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="u"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="o"
    body: BlockStatement[17,54]
      body: IfStatement[18,53]
        test: Identifier[21,22] name="u"
        consequent: ExpressionStatement[23,27]
          expression: CallExpression[23,26]
            callee: Identifier[23,24] name="g"
        alternate: IfStatement[32,53]
          test: Identifier[35,36] name="t"
          consequent: ExpressionStatement[37,43]
            expression: AssignmentExpression[37,42] operator="="
              left: MemberExpression[37,40]
                object: Identifier[37,38] name="o"
                property: Identifier[39,40] name="a"
              right: Literal[41,42] value=1 raw="1"
          alternate: ExpressionStatement[48,53]
            expression: AssignmentExpression[48,53] operator="="
              left: MemberExpression[48,51]
                object: Identifier[48,49] name="o"
                property: Identifier[50,51] name="a"
              right: Literal[52,53] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(u, t, o) {
  if (u) g(); else if (t) o.a = 1; else o.a = 2;
}
```

## prints {"mode":"minify"}: code

```
function f(u,t,o){if(u)g();else if(t)o.a=1;else o.a=2}
```

## prints {"mode":"copy"}: code

```
function f(u,t,o){if(u)g();else if(t)o.a=1;else o.a=2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(u,t,o){u?g():o.a=t?1:2}
```
