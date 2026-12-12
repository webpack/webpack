## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] !/~[25,26] num[26,27] ;[27,28] return[28,34] !/~[34,35] num[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,37]
      body[0]: IfStatement[14,28]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,28]
          argument: UnaryExpression[25,27] prefix operator="!"
            argument: Literal[26,27] value=0 raw="0"
      body[1]: ReturnStatement[28,36]
        argument: UnaryExpression[34,36] prefix operator="!"
          argument: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return !0;
  return !1;
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return!0;return!1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return!!n}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return!0;return!1}
```
