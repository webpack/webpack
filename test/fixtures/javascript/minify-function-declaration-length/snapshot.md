## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] name[22,23] =[24,25] num[26,27] ,[27,28] name[29,30] )[30,31] {[32,33] }[33,34] function[35,43] name[44,49] ([49,50] name[50,51] ,[51,52] name[53,54] )[54,55] {[56,57] }[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,83] .[83,84] name[84,90] ,[90,91] name[92,97] .[97,98] name[98,104] )[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,21] name="defaultFirst"
    params[0]: AssignmentPattern[22,27]
      left: Identifier[22,23] name="a"
      right: Literal[26,27] value=1 raw="1"
    params[1]: Identifier[29,30] name="b"
    body: BlockStatement[32,34]
  body[1]: FunctionDeclaration[35,58]
    id: Identifier[44,49] name="plain"
    params[0]: Identifier[50,51] name="a"
    params[1]: Identifier[53,54] name="b"
    body: BlockStatement[56,58]
  body[2]: ExpressionStatement[59,106]
    expression: CallExpression[59,105]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments[0]: MemberExpression[71,90]
        object: Identifier[71,83] name="defaultFirst"
        property: Identifier[84,90] name="length"
      arguments[1]: MemberExpression[92,104]
        object: Identifier[92,97] name="plain"
        property: Identifier[98,104] name="length"
```

## prints {"mode":"beautify"}: code

```
function defaultFirst(a = 1, b) {}
function plain(a, b) {}
console.log(defaultFirst.length, plain.length);
```

## prints {"mode":"minify"}: code

```
function defaultFirst(a=1,b){}function plain(a,b){}console.log(defaultFirst.length,plain.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function defaultFirst(){}function plain(a,b){}console.log(0,2);
```

## prints {"mode":"copy"}: code

```
function defaultFirst(a = 1, b) {} function plain(a, b) {} console.log(defaultFirst.length, plain.length);

```
