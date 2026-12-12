## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] ==/!=/===/!==[18,21] num[21,22] )[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] else[27,31] if[32,34] ([34,35] name[35,36] ==/!=/===/!==[36,39] num[39,40] )[40,41] name[41,42] ([42,43] )[43,44] ;[44,45] else[45,49] name[50,51] ([51,52] )[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,54]
      body: IfStatement[14,53]
        test: BinaryExpression[17,22] operator="==="
          left: Identifier[17,18] name="v"
          right: Literal[21,22] value=1 raw="1"
        consequent: ExpressionStatement[23,27]
          expression: CallExpression[23,26]
            callee: Identifier[23,24] name="g"
        alternate: IfStatement[32,53]
          test: BinaryExpression[35,40] operator="==="
            left: Identifier[35,36] name="v"
            right: Literal[39,40] value=2 raw="2"
          consequent: ExpressionStatement[41,45]
            expression: CallExpression[41,44]
              callee: Identifier[41,42] name="g"
          alternate: ExpressionStatement[50,53]
            expression: CallExpression[50,53]
              callee: Identifier[50,51] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(v) {
  if (v === 1) g(); else if (v === 2) g(); else g();
}
```

## prints {"mode":"minify"}: code

```
function f(v){if(v===1)g();else if(v===2)g();else g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(v){g()}
```

## prints {"mode":"copy"}: code

```
function f(v){if(v===1)g();else if(v===2)g();else g()}
```
