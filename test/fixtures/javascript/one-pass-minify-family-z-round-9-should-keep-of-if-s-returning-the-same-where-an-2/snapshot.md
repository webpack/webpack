## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] !/~[27,28] num[28,29] ;[29,30] if[30,32] ([32,33] name[33,34] )[34,35] return[35,41] !/~[41,42] num[42,43] ;[43,44] return[44,50] name[51,52] ([52,53] )[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,55]
      body[0]: IfStatement[16,30]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,30]
          argument: UnaryExpression[27,29] prefix operator="!"
            argument: Literal[28,29] value=0 raw="0"
      body[1]: IfStatement[30,44]
        test: Identifier[33,34] name="b"
        consequent: ReturnStatement[35,44]
          argument: UnaryExpression[41,43] prefix operator="!"
            argument: Literal[42,43] value=0 raw="0"
      body[2]: ReturnStatement[44,54]
        argument: CallExpression[51,54]
          callee: Identifier[51,52] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return !0;
  if (b) return !0;
  return c();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return!0;if(b)return!0;return c()}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return!0;if(b)return!0;return c()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b){return a||b?!0:c()}
```
