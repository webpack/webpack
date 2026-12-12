## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,17] .[17,18] name[18,19] =[20,21] name[22,23] ;[23,24] function[25,33] name[34,35] ([35,36] )[36,37] {[38,39] name[40,41] ([41,42] )[42,43] ;[43,44] return[45,51] name[52,53] ([53,54] num[54,55] )[55,56] }[57,58] function[59,67] name[68,69] ([69,70] )[70,71] {[72,73] return[74,80] name[81,82] ([82,83] )[83,84] }[85,86] return[87,93] name[94,95] }[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: FunctionDeclaration[0,97]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[14,97]
      body[0]: ExpressionStatement[16,24]
        expression: AssignmentExpression[16,23] operator="="
          left: MemberExpression[16,19]
            object: Identifier[16,17] name="t"
            property: Identifier[18,19] name="e"
          right: Identifier[22,23] name="a"
      body[1]: FunctionDeclaration[25,58]
        id: Identifier[34,35] name="c"
        body: BlockStatement[38,58]
          body[0]: ExpressionStatement[40,44]
            expression: CallExpression[40,43]
              callee: Identifier[40,41] name="h"
          body[1]: ReturnStatement[45,56]
            argument: CallExpression[52,56]
              callee: Identifier[52,53] name="g"
              arguments: Literal[54,55] value=1 raw="1"
      body[2]: FunctionDeclaration[59,86]
        id: Identifier[68,69] name="a"
        body: BlockStatement[72,86]
          body: ReturnStatement[74,84]
            argument: CallExpression[81,84]
              callee: Identifier[81,82] name="c"
      body[3]: ReturnStatement[87,95]
        argument: Identifier[94,95] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  t.e = a;
  function c() {
    h();
    return g(1);
  }
  function a() {
    return c();
  }
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(t){t.e=a;function c(){h();return g(1)}function a(){return c()}return t}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n.e=function(){return h(),g(1)},n}
```

## prints {"mode":"copy"}: code

```
function f(t) { t.e = a; function c() { h(); return g(1) } function a() { return c() } return t }
```
