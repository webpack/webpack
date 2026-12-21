## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] =[14,15] name[15,16] ?[16,17] !/~[17,18] num[18,19] :[19,20] !/~[20,21] num[21,22] )[22,23] {[23,24] return[24,30] name[31,32] ?[32,33] !/~[33,34] num[34,35] :[35,36] !/~[36,37] num[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="n"
    params[1]: AssignmentPattern[13,22]
      left: Identifier[13,14] name="b"
      right: ConditionalExpression[15,22]
        test: Identifier[15,16] name="n"
        consequent: UnaryExpression[17,19] prefix operator="!"
          argument: Literal[18,19] value=0 raw="0"
        alternate: UnaryExpression[20,22] prefix operator="!"
          argument: Literal[21,22] value=0 raw="0"
    body: BlockStatement[23,39]
      body: ReturnStatement[24,38]
        argument: ConditionalExpression[31,38]
          test: Identifier[31,32] name="n"
          consequent: UnaryExpression[33,35] prefix operator="!"
            argument: Literal[34,35] value=1 raw="1"
          alternate: UnaryExpression[36,38] prefix operator="!"
            argument: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(n, b = (n ? !0 : !0)) {
  return n ? !1 : !1;
}
```

## prints {"mode":"minify"}: code

```
function f(n,b=(n?!0:!0)){return n?!1:!1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,f=(n,!0)){return!1}
```

## prints {"mode":"copy"}: code

```
function f(n,b=n?!0:!0){return n?!1:!1}
```
