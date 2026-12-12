## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] instanceof[25,35] name[36,37] ?[37,38] !/~[38,39] num[39,40] :[40,41] !/~[41,42] num[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,44]
      body: ReturnStatement[16,43]
        argument: ConditionalExpression[23,43]
          test: BinaryExpression[23,37] operator="instanceof"
            left: Identifier[23,24] name="a"
            right: Identifier[36,37] name="b"
          consequent: UnaryExpression[38,40] prefix operator="!"
            argument: Literal[39,40] value=0 raw="0"
          alternate: UnaryExpression[41,43] prefix operator="!"
            argument: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return a instanceof b ? !0 : !1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return a instanceof b?!0:!1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,a){return n instanceof a}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return a instanceof b?!0:!1}
```
