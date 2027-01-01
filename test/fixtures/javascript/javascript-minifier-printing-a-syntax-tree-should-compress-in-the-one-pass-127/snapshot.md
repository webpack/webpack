## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,17] =[18,19] num[20,21] ;[21,22] return[23,29] name[30,39] [[39,40] num[40,41] ][41,42] }[43,44] function[45,53] name[54,55] ([55,56] name[56,57] )[57,58] {[59,60] name[61,62] =[63,64] num[65,66] ;[66,67] return[68,74] ([75,76] )[76,77] =>[78,80] name[81,90] }[91,92] function[93,101] name[102,103] ([103,104] name[104,105] )[105,106] {[107,108] name[109,110] =[111,112] num[113,114] ;[114,115] return[116,122] function[123,131] ([132,133] )[133,134] {[135,136] return[137,143] name[144,153] }[154,155] }[156,157] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,44]
      body[0]: ExpressionStatement[16,22]
        expression: AssignmentExpression[16,21] operator="="
          left: Identifier[16,17] name="a"
          right: Literal[20,21] value=1 raw="1"
      body[1]: ReturnStatement[23,42]
        argument: MemberExpression[30,42] computed
          object: Identifier[30,39] name="arguments"
          property: Literal[40,41] value=0 raw="0"
  body[1]: FunctionDeclaration[45,92]
    id: Identifier[54,55] name="k"
    params: Identifier[56,57] name="b"
    body: BlockStatement[59,92]
      body[0]: ExpressionStatement[61,67]
        expression: AssignmentExpression[61,66] operator="="
          left: Identifier[61,62] name="b"
          right: Literal[65,66] value=1 raw="1"
      body[1]: ReturnStatement[68,90]
        argument: ArrowFunctionExpression[75,90] expression
          body: Identifier[81,90] name="arguments"
  body[2]: FunctionDeclaration[93,157]
    id: Identifier[102,103] name="m"
    params: Identifier[104,105] name="c"
    body: BlockStatement[107,157]
      body[0]: ExpressionStatement[109,115]
        expression: AssignmentExpression[109,114] operator="="
          left: Identifier[109,110] name="c"
          right: Literal[113,114] value=1 raw="1"
      body[1]: ReturnStatement[116,155]
        argument: FunctionExpression[123,155]
          body: BlockStatement[135,155]
            body: ReturnStatement[137,153]
              argument: Identifier[144,153] name="arguments"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  a = 1;
  return arguments[0];
}
function k(b) {
  b = 1;
  return () => arguments;
}
function m(c) {
  c = 1;
  return function () {
    return arguments;
  };
}
```

## prints {"mode":"minify"}: code

```
function f(a){a=1;return arguments[0]}function k(b){b=1;return()=>arguments}function m(c){c=1;return function(){return arguments}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n=1,arguments[0]}function k(n){return n=1,()=>arguments}function m(n){return function(){return arguments}}
```

## prints {"mode":"copy"}: code

```
function f(a) { a = 1; return arguments[0] } function k(b) { b = 1; return () => arguments } function m(c) { c = 1; return function () { return arguments } }
```
