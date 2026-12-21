## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] name[24,25] ;[25,26] return[26,32] [[32,33] name[33,34] ][34,35] [[35,36] num[36,37] ][37,38] .[38,39] name[39,46] ([46,47] num[47,48] )[48,49] }[49,50] name[50,57] .[57,58] name[58,61] ([61,62] name[62,63] ([63,64] num[64,65] ,[65,66] num[66,67] )[67,68] )[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,50]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="r"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Identifier[24,25] name="b"
      body[1]: ReturnStatement[26,49]
        argument: CallExpression[32,49]
          callee: MemberExpression[32,46]
            object: MemberExpression[32,38] computed
              object: ArrayExpression[32,35]
                elements: Identifier[33,34] name="r"
              property: Literal[36,37] value=0 raw="0"
            property: Identifier[39,46] name="toFixed"
          arguments: Literal[47,48] value=1 raw="1"
  body[1]: ExpressionStatement[50,69]
    expression: CallExpression[50,69]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments: CallExpression[62,68]
        callee: Identifier[62,63] name="g"
        arguments[0]: Literal[64,65] value=1 raw="1"
        arguments[1]: Literal[66,67] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a + b;
  return [r][0].toFixed(1);
}
console.log(g(1, 2));
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a+b;return[r][0].toFixed(1)}console.log(g(1,2));
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a+b;return[r][0].toFixed(1)}console.log(g(1,2))
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){return[a+b][0].toFixed(1)}console.log(g(1,2));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script"}: code

```
function g(o,r){return[o+r][0].toFixed(1)}console.log(g(1,2));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log("3.0");
```
