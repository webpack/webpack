## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] !/~[17,18] !/~[18,19] name[19,20] )[20,21] return[21,27] !/~[27,28] num[28,29] ;[29,30] return[30,36] !/~[36,37] num[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,39]
      body[0]: IfStatement[14,30]
        test: UnaryExpression[17,20] prefix operator="!"
          argument: UnaryExpression[18,20] prefix operator="!"
            argument: Identifier[19,20] name="x"
        consequent: ReturnStatement[21,30]
          argument: UnaryExpression[27,29] prefix operator="!"
            argument: Literal[28,29] value=0 raw="0"
      body[1]: ReturnStatement[30,38]
        argument: UnaryExpression[36,38] prefix operator="!"
          argument: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (!!x) return !0;
  return !1;
}
```

## prints {"mode":"minify"}: code

```
function f(x){if(!!x)return!0;return!1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return!!n}
```

## prints {"mode":"copy"}: code

```
function f(x){if(!!x)return!0;return!1}
```
