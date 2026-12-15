## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] name[12,13] ,[13,14] name[15,25] =[26,27] true[28,32] ,[32,33] ...[34,37] name[37,51] )[51,52] {[53,54] name[56,63] .[63,64] name[64,67] ([67,68] name[68,69] .[69,70] name[70,74] .[74,75] name[75,81] ,[81,82] name[83,84] .[84,85] name[85,91] )[91,92] ;[92,93] }[94,95] )[95,96] ([96,97] )[97,98] ;[98,99] function[101,109] name[110,111] ([111,112] name[112,113] ,[113,114] name[115,116] =[117,118] num[119,120] ,[120,121] name[122,123] )[123,124] {[125,126] name[128,135] .[135,136] name[136,139] ([139,140] name[140,141] .[141,142] name[142,148] ,[148,149] name[150,151] )[151,152] ;[152,153] }[154,155] name[156,157] ([157,158] num[158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: ExpressionStatement[0,99]
    expression: CallExpression[0,98]
      callee: FunctionExpression[1,95]
        id: Identifier[10,11] name="f"
        params[0]: Identifier[12,13] name="a"
        params[1]: AssignmentPattern[15,32]
          left: Identifier[15,25] name="notCounted"
          right: Literal[28,32] value=true raw="true"
        params[2]: RestElement[34,51]
          argument: Identifier[37,51] name="alsoNotCounted"
        body: BlockStatement[53,95]
          body: ExpressionStatement[56,93]
            expression: CallExpression[56,92]
              callee: MemberExpression[56,67]
                object: Identifier[56,63] name="console"
                property: Identifier[64,67] name="log"
              arguments[0]: MemberExpression[68,81]
                object: MemberExpression[68,74]
                  object: Identifier[68,69] name="f"
                  property: Identifier[70,74] name="name"
                property: Identifier[75,81] name="length"
              arguments[1]: MemberExpression[83,91]
                object: Identifier[83,84] name="f"
                property: Identifier[85,91] name="length"
  body[1]: FunctionDeclaration[101,155]
    id: Identifier[110,111] name="g"
    params[0]: Identifier[112,113] name="a"
    params[1]: AssignmentPattern[115,120]
      left: Identifier[115,116] name="b"
      right: Literal[119,120] value=2 raw="2"
    params[2]: Identifier[122,123] name="c"
    body: BlockStatement[125,155]
      body: ExpressionStatement[128,153]
        expression: CallExpression[128,152]
          callee: MemberExpression[128,139]
            object: Identifier[128,135] name="console"
            property: Identifier[136,139] name="log"
          arguments[0]: MemberExpression[140,148]
            object: Identifier[140,141] name="g"
            property: Identifier[142,148] name="length"
          arguments[1]: Identifier[150,151] name="a"
  body[2]: ExpressionStatement[156,161]
    expression: CallExpression[156,160]
      callee: Identifier[156,157] name="g"
      arguments: Literal[158,159] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function f(a, notCounted = true, ...alsoNotCounted) {
    console.log(f.name.length, f.length);
  }
)();
function g(a, b = 2, c) {
  console.log(g.length, a);
}
g(1);
```

## prints {"mode":"minify"}: code

```
(function f(a,notCounted=true,...alsoNotCounted){console.log(f.name.length,f.length)})();function g(a,b=2,c){console.log(g.length,a)}g(1);
```

## prints {"mode":"minify","compress":{"keep_fargs":false},"mangle":false}: code

```
(function f(a){console.log(f.name.length,f.length)})();function g(a){console.log(1,a)}g(1);
```

## prints {"mode":"minify","compress":{"keep_fargs":false,"toplevel":true},"mangle":false}: code

```
(function f(a){console.log(f.name.length,f.length)})();function g(a){console.log(1,a)}g(1);
```

## prints {"mode":"copy"}: code

```
(function f(a, notCounted = true, ...alsoNotCounted) {
	console.log(f.name.length, f.length);
})();

function g(a, b = 2, c) {
	console.log(g.length, a);
}
g(1);

```
