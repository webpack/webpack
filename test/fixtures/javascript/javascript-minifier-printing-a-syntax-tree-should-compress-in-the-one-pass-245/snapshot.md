## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] !/~[17,18] name[18,19] )[19,20] return[20,26] !/~[26,27] num[27,28] ;[28,29] return[29,35] !/~[35,36] num[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,38]
      body[0]: IfStatement[14,29]
        test: UnaryExpression[17,19] prefix operator="!"
          argument: Identifier[18,19] name="n"
        consequent: ReturnStatement[20,29]
          argument: UnaryExpression[26,28] prefix operator="!"
            argument: Literal[27,28] value=0 raw="0"
      body[1]: ReturnStatement[29,37]
        argument: UnaryExpression[35,37] prefix operator="!"
          argument: Literal[36,37] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  if (!n) return !0;
  return !1;
}
```

## prints {"mode":"minify"}: code

```
function f(n){if(!n)return!0;return!1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return!n}
```

## prints {"mode":"copy"}: code

```
function f(n){if(!n)return!0;return!1}
```
