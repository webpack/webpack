## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[7,8] ;[8,9] name[10,17] .[17,18] name[18,21] ([21,22] function[22,30] ([30,31] name[31,40] )[40,41] {[42,43] return[45,51] function[52,60] ([60,61] )[61,62] {[63,64] if[67,69] ([70,71] name[71,72] )[72,73] return[74,80] name[81,82] ;[82,83] if[86,88] ([89,90] name[90,91] )[91,92] return[93,99] name[100,101] ;[101,102] }[104,105] ;[105,106] }[107,108] ([108,109] num[109,110] )[110,111] ([111,112] )[112,113] )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[7,8]
      id: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,115]
    expression: CallExpression[10,114]
      callee: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
      arguments: CallExpression[22,113]
        callee: CallExpression[22,111]
          callee: FunctionExpression[22,108]
            params: Identifier[31,40] name="undefined"
            body: BlockStatement[42,108]
              body: ReturnStatement[45,106]
                argument: FunctionExpression[52,105]
                  body: BlockStatement[63,105]
                    body[0]: IfStatement[67,83]
                      test: Identifier[71,72] name="a"
                      consequent: ReturnStatement[74,83]
                        argument: Identifier[81,82] name="b"
                    body[1]: IfStatement[86,102]
                      test: Identifier[90,91] name="c"
                      consequent: ReturnStatement[93,102]
                        argument: Identifier[100,101] name="d"
          arguments: Literal[109,110] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a, c;
console.log(
  function (undefined) {
    return function () {
      if (a) return b;
      if (c) return d;
    };
  }(1)()
);
```

## prints {"mode":"minify"}: code

```
var a,c;console.log(function(undefined){return function(){if(a)return b;if(c)return d}}(1)());
```

## prints {"compress":{"defaults":false,"conditionals":true,"if_return":true,"inline":true,"unsafe":false,"unused":true},"mangle":{},"mode":"minify"}: code

```
var a,c;console.log(a?b:c?d:void 0);
```

## prints {"mode":"copy"}: code

```
var a, c;
console.log(function(undefined) {
 return function() {
  if (a) return b;
  if (c) return d;
 };
}(1)());

```
