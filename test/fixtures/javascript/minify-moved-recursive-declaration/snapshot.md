## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[28,34] name[35,36] ?[37,38] name[39,40] *[41,42] name[43,44] ([44,45] name[45,46] +/-[47,48] num[49,50] )[50,51] :[52,53] num[54,55] ;[55,56] }[65,66] name[75,82] .[82,83] name[83,86] ([86,87] name[87,88] ([88,89] num[89,90] )[90,91] )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: FunctionDeclaration[0,66]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[14,66]
      body: ReturnStatement[28,56]
        argument: ConditionalExpression[35,55]
          test: Identifier[35,36] name="n"
          consequent: BinaryExpression[39,51] operator="*"
            left: Identifier[39,40] name="n"
            right: CallExpression[43,51]
              callee: Identifier[43,44] name="f"
              arguments: BinaryExpression[45,50] operator="-"
                left: Identifier[45,46] name="n"
                right: Literal[49,50] value=1 raw="1"
          alternate: Literal[54,55] value=1 raw="1"
  body[1]: ExpressionStatement[75,93]
    expression: CallExpression[75,92]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[87,91]
        callee: Identifier[87,88] name="f"
        arguments: Literal[89,90] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  return n ? n * f(n - 1) : 1;
}
console.log(f(5));
```

## prints {"mode":"minify"}: code

```
function f(n){return n?n*f(n-1):1}console.log(f(5));
```

## prints {"mode":"minify","compress":{"defaults":false,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false}: code

```
console.log(function f(n){return n?n*f(n-1):1}(5));
```

## prints {"mode":"copy"}: code

```
function f(n) {
            return n ? n * f(n - 1) : 1;
        }
        console.log(f(5));

```
