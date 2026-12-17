## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] [[19,20] typeof[20,26] function[27,35] ([35,36] )[36,37] {[37,38] }[38,39] ,[39,40] typeof[40,46] ([46,47] ([47,48] )[48,49] =>[49,51] num[51,52] )[52,53] ][53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body: ReturnStatement[13,54]
        argument: ArrayExpression[19,54]
          elements[0]: UnaryExpression[20,39] prefix operator="typeof"
            argument: FunctionExpression[27,39]
              body: BlockStatement[37,39]
          elements[1]: UnaryExpression[40,53] prefix operator="typeof"
            argument: ArrowFunctionExpression[47,52] expression
              body: Literal[51,52] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return [typeof function () {}, typeof (() => 4)];
}
```

## prints {"mode":"minify"}: code

```
function f(){return[typeof function(){},typeof(()=>4)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return["function","function"]}
```

## prints {"mode":"copy"}: code

```
function f(){return[typeof function(){},typeof(()=>4)]}
```
