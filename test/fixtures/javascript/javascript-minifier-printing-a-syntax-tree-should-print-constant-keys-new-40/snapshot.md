## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] ==/!=/===/!==[18,21] void[21,25] num[26,27] )[27,28] return[28,34] ;[34,35] if[35,37] ([37,38] name[38,39] ([39,40] )[40,41] )[41,42] return[42,48] name[49,50] ;[50,51] return[51,57] name[58,59] ([59,60] name[60,61] )[61,62] }[62,63] function[63,71] name[72,73] ([73,74] name[74,75] )[75,76] {[76,77] if[77,79] ([79,80] name[80,81] )[81,82] {[82,83] name[83,84] ([84,85] )[85,86] ;[86,87] if[87,89] ([89,90] name[90,91] )[91,92] return[92,98] num[99,100] ;[100,101] return[101,107] num[108,109] }[109,110] }[110,111] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,63]
      body[0]: IfStatement[14,35]
        test: BinaryExpression[17,27] operator="==="
          left: Identifier[17,18] name="v"
          right: UnaryExpression[21,27] prefix operator="void"
            argument: Literal[26,27] value=0 raw="0"
        consequent: ReturnStatement[28,35]
      body[1]: IfStatement[35,51]
        test: CallExpression[38,41]
          callee: Identifier[38,39] name="c"
        consequent: ReturnStatement[42,51]
          argument: Identifier[49,50] name="v"
      body[2]: ReturnStatement[51,62]
        argument: CallExpression[58,62]
          callee: Identifier[58,59] name="d"
          arguments: Identifier[60,61] name="v"
  body[1]: FunctionDeclaration[63,111]
    id: Identifier[72,73] name="g"
    params: Identifier[74,75] name="x"
    body: BlockStatement[76,111]
      body: IfStatement[77,110]
        test: Identifier[80,81] name="x"
        consequent: BlockStatement[82,110]
          body[0]: ExpressionStatement[83,87]
            expression: CallExpression[83,86]
              callee: Identifier[83,84] name="a"
          body[1]: IfStatement[87,101]
            test: Identifier[90,91] name="b"
            consequent: ReturnStatement[92,101]
              argument: Literal[99,100] value=1 raw="1"
          body[2]: ReturnStatement[101,109]
            argument: Literal[108,109] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(v) {
  if (v === void 0) return;
  if (c()) return v;
  return d(v);
}
function g(x) {
  if (x) {
    a();
    if (b) return 1;
    return 2;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(v){if(v===void 0)return;if(c())return v;return d(v)}function g(x){if(x){a();if(b)return 1;return 2}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
function f(r){if(r!==void 0)return c()?r:d(r)}function g(r){if(r)return a(),b?1:2}
```

## prints {"mode":"copy"}: code

```
function f(v){if(v===void 0)return;if(c())return v;return d(v)}function g(x){if(x){a();if(b)return 1;return 2}}
```
