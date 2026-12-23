## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] )[20,21] {[22,23] return[28,34] name[35,41] ([41,42] string[42,52|43,51]="shadowed" )[52,53] ;[53,54] }[55,56] name[58,65] .[65,66] name[66,69] ([69,70] name[70,74] ([74,75] ([75,76] name[76,81] )[81,82] =>[83,85] name[86,91] )[91,92] )[92,93] ;[93,94] name[95,102] .[102,103] name[103,106] ([106,107] typeof[107,113] name[114,120] ([120,121] string[121,133|122,132]="unshadowed" )[133,134] )[134,135] ;[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,13] name="call"
    params: Identifier[14,20] name="Symbol"
    body: BlockStatement[22,56]
      body: ReturnStatement[28,54]
        argument: CallExpression[35,53]
          callee: Identifier[35,41] name="Symbol"
          arguments: Literal[42,52] value="shadowed" raw="\"shadowed\""
  body[1]: ExpressionStatement[58,94]
    expression: CallExpression[58,93]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments: CallExpression[70,92]
        callee: Identifier[70,74] name="call"
        arguments: ArrowFunctionExpression[75,91] expression
          params: Identifier[76,81] name="value"
          body: Identifier[86,91] name="value"
  body[2]: ExpressionStatement[95,136]
    expression: CallExpression[95,135]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments: UnaryExpression[107,134] prefix operator="typeof"
        argument: CallExpression[114,134]
          callee: Identifier[114,120] name="Symbol"
          arguments: Literal[121,133] value="unshadowed" raw="\"unshadowed\""
```

## prints {"mode":"beautify"}: code

```
function call(Symbol) {
  return Symbol("shadowed");
}

console.log(call((value) => value));
console.log(typeof Symbol("unshadowed"));
```

## prints {"mode":"minify"}: code

```
function call(Symbol){return Symbol("shadowed")}console.log(call(value=>value));console.log(typeof Symbol("unshadowed"));
```

## prints {"compress":{"defaults":false,"unsafe_symbols":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
function call(Symbol){return Symbol("shadowed")}console.log(call(value=>value));console.log(typeof Symbol());
```

## prints {"mode":"copy"}: code

```
function call(Symbol) {
    return Symbol("shadowed");
}

console.log(call((value) => value));
console.log(typeof Symbol("unshadowed"));

```

## prints {"mode":"minify","compress":{"defaults":false,"unsafe_symbols":true},"mangle":false}: code

```
function call(Symbol){return Symbol("shadowed")}console.log(call(value=>value));console.log(typeof Symbol());
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
function call(Symbol){return Symbol("shadowed")}console.log(call(value=>value));console.log(typeof Symbol("unshadowed"));
```
