## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] var[18,21] name[22,23] =[23,24] name[24,25] ??[25,27] name[27,28] ;[28,29] return[29,35] name[36,37] &&[37,39] name[39,40] }[40,41] name[41,48] .[48,49] name[49,52] ([52,53] name[53,54] ([54,55] num[55,56] ,[56,57] num[57,58] ,[58,59] num[59,60] )[60,61] ,[61,62] name[62,63] ([63,64] null[64,68] ,[68,69] num[69,70] ,[70,71] num[71,72] )[72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="b"
    params[1]: Identifier[13,14] name="c"
    params[2]: Identifier[15,16] name="d"
    body: BlockStatement[17,41]
      body[0]: VariableDeclaration[18,29] kind="var"
        declarations: VariableDeclarator[22,28]
          id: Identifier[22,23] name="t"
          init: LogicalExpression[24,28] operator="??"
            left: Identifier[24,25] name="b"
            right: Identifier[27,28] name="c"
      body[1]: ReturnStatement[29,40]
        argument: LogicalExpression[36,40] operator="&&"
          left: Identifier[36,37] name="t"
          right: Identifier[39,40] name="d"
  body[1]: ExpressionStatement[41,74]
    expression: CallExpression[41,74]
      callee: MemberExpression[41,52]
        object: Identifier[41,48] name="console"
        property: Identifier[49,52] name="log"
      arguments[0]: CallExpression[53,61]
        callee: Identifier[53,54] name="f"
        arguments[0]: Literal[55,56] value=1 raw="1"
        arguments[1]: Literal[57,58] value=2 raw="2"
        arguments[2]: Literal[59,60] value=3 raw="3"
      arguments[1]: CallExpression[62,73]
        callee: Identifier[62,63] name="f"
        arguments[0]: Literal[64,68] raw="null"
        arguments[1]: Literal[69,70] value=0 raw="0"
        arguments[2]: Literal[71,72] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(b, c, d) {
  var t = b ?? c;
  return t && d;
}
console.log(f(1, 2, 3), f(null, 0, 1));
```

## prints {"mode":"minify"}: code

```
function f(b,c,d){var t=b??c;return t&&d}console.log(f(1,2,3),f(null,0,1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(n,c,f){return(n??c)&&f}console.log(f(1,2,3),f(null,0,1));
```

## prints {"mode":"copy"}: code

```
function f(b,c,d){var t=b??c;return t&&d}console.log(f(1,2,3),f(null,0,1))
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
console.log(3,0);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
console.log(3,0);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"namedScalars"}}: code

```
console.log(3,0);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"namedScalars"}}: check

```
{"profiles":116,"actualScript":58,"actualModule":58,"recovered":true}
```
