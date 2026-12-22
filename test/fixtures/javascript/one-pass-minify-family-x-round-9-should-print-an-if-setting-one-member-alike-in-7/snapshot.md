## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] name[21,22] =[22,23] num[23,24] ;[24,25] else[25,29] name[30,31] =[31,32] num[32,33] ;[33,34] return[34,40] name[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="a"
    body: BlockStatement[15,43]
      body[0]: IfStatement[16,34]
        test: Identifier[19,20] name="t"
        consequent: ExpressionStatement[21,25]
          expression: AssignmentExpression[21,24] operator="="
            left: Identifier[21,22] name="a"
            right: Literal[23,24] value=1 raw="1"
        alternate: ExpressionStatement[30,34]
          expression: AssignmentExpression[30,33] operator="="
            left: Identifier[30,31] name="a"
            right: Literal[32,33] value=2 raw="2"
      body[1]: ReturnStatement[34,42]
        argument: Identifier[41,42] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(t, a) {
  if (t) a = 1; else a = 2;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(t,a){if(t)a=1;else a=2;return a}
```

## prints {"mode":"copy"}: code

```
function f(t,a){if(t)a=1;else a=2;return a}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,a){return t?1:2}
```
