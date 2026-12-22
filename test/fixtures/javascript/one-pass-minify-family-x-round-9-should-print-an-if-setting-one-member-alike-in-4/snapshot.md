## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] {[21,22] name[22,23] .[23,24] name[24,25] =[25,26] num[26,27] ;[27,28] name[28,29] ([29,30] )[30,31] }[31,32] else[32,36] name[37,38] .[38,39] name[39,40] =[40,41] num[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,43]
      body: IfStatement[16,42]
        test: Identifier[19,20] name="t"
        consequent: BlockStatement[21,32]
          body[0]: ExpressionStatement[22,28]
            expression: AssignmentExpression[22,27] operator="="
              left: MemberExpression[22,25]
                object: Identifier[22,23] name="o"
                property: Identifier[24,25] name="a"
              right: Literal[26,27] value=1 raw="1"
          body[1]: ExpressionStatement[28,31]
            expression: CallExpression[28,31]
              callee: Identifier[28,29] name="g"
        alternate: ExpressionStatement[37,42]
          expression: AssignmentExpression[37,42] operator="="
            left: MemberExpression[37,40]
              object: Identifier[37,38] name="o"
              property: Identifier[39,40] name="a"
            right: Literal[41,42] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(t, o) {
  if (t) {
    o.a = 1;
    g();
  } else o.a = 2;
}
```

## prints {"mode":"minify"}: code

```
function f(t,o){if(t){o.a=1;g()}else o.a=2}
```

## prints {"mode":"copy"}: code

```
function f(t,o){if(t){o.a=1;g()}else o.a=2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,o){t?(o.a=1,g()):o.a=2}
```
