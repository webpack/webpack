## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[15,16] ([16,17] ([17,18] num[18,19] ||[20,22] +/-[23,24] name[24,25] )[25,26] ?[27,28] num[29,30] :[31,32] num[33,34] ,[34,35] ([36,37] num[37,38] ||[39,41] name[42,46] .[46,47] name[47,49] )[49,50] ?[51,52] num[53,54] :[55,56] num[57,58] )[58,59] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,61]
      body: ExpressionStatement[15,59]
        expression: CallExpression[15,59]
          callee: Identifier[15,16] name="g"
          arguments[0]: ConditionalExpression[17,34]
            test: LogicalExpression[18,25] operator="||"
              left: Literal[18,19] value=1 raw="1"
              right: UnaryExpression[23,25] prefix operator="-"
                argument: Identifier[24,25] name="a"
            consequent: Literal[29,30] value=1 raw="1"
            alternate: Literal[33,34] value=2 raw="2"
          arguments[1]: ConditionalExpression[36,58]
            test: LogicalExpression[37,49] operator="||"
              left: Literal[37,38] value=1 raw="1"
              right: MemberExpression[42,49]
                object: Identifier[42,46] name="Math"
                property: Identifier[47,49] name="PI"
            consequent: Literal[53,54] value=3 raw="3"
            alternate: Literal[57,58] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  g(1 || -a ? 1 : 2, 1 || Math.PI ? 3 : 4);
}
```

## prints {"mode":"minify"}: code

```
function f(a){g(1||-a?1:2,1||Math.PI?3:4)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a){g(1,3)}
```

## prints {"mode":"copy"}: code

```
function f(a){ g((1 || -a) ? 1 : 2, (1 || Math.PI) ? 3 : 4) }
```
