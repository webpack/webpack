## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] name[21,26] )[26,27] {[28,29] return[30,36] name[37,42] |[43,44] num[45,46] ;[46,47] }[48,49] name[50,57] ([57,58] )[58,59] ;[59,60] name[61,68] .[68,69] name[69,72] ([72,73] name[73,84] ([84,85] num[85,86] )[86,87] ==/!=/===/!==[88,91] num[92,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,20] name="replaceable"
    params: Identifier[21,26] name="value"
    body: BlockStatement[28,49]
      body: ReturnStatement[30,47]
        argument: BinaryExpression[37,46] operator="|"
          left: Identifier[37,42] name="value"
          right: Literal[45,46] value=0 raw="0"
  body[1]: ExpressionStatement[50,60]
    expression: CallExpression[50,59]
      callee: Identifier[50,57] name="replace"
  body[2]: ExpressionStatement[61,95]
    expression: CallExpression[61,94]
      callee: MemberExpression[61,72]
        object: Identifier[61,68] name="console"
        property: Identifier[69,72] name="log"
      arguments: BinaryExpression[73,93] operator="==="
        left: CallExpression[73,87]
          callee: Identifier[73,84] name="replaceable"
          arguments: Literal[85,86] value=0 raw="0"
        right: Literal[92,93] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function replaceable(value) {
  return value | 0;
}
replace();
console.log(replaceable(0) === 0);
```

## prints {"mode":"minify"}: code

```
function replaceable(value){return value|0}replace();console.log(replaceable(0)===0);
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"inline":false,"reduce_funcs":false,"toplevel":false},"mangle":false}: code

```
function replaceable(value){return value|0}replace(),console.log(replaceable(0)===0);
```

## prints {"mode":"copy"}: code

```
function replaceable(value) { return value | 0; }
replace();
console.log(replaceable(0) === 0);

```
