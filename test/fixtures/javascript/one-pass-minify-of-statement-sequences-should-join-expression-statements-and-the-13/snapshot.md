## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[13,22|14,21]="use asm" ;[22,23] function[23,31] name[32,33] ([33,34] name[34,35] )[35,36] {[36,37] name[37,38] =[38,39] name[39,40] |[40,41] num[41,42] ;[42,43] name[43,44] =[44,45] name[45,46] |[46,47] num[47,48] ;[48,49] return[49,55] name[56,57] |[57,58] num[58,59] }[59,60] return[60,66] name[67,68] }[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: FunctionDeclaration[0,69]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,69]
      body[0]: ExpressionStatement[13,23] directive="use asm"
        expression: Literal[13,22] value="use asm" raw="\"use asm\""
      body[1]: FunctionDeclaration[23,60]
        id: Identifier[32,33] name="g"
        params: Identifier[34,35] name="a"
        body: BlockStatement[36,60]
          body[0]: ExpressionStatement[37,43]
            expression: AssignmentExpression[37,42] operator="="
              left: Identifier[37,38] name="a"
              right: BinaryExpression[39,42] operator="|"
                left: Identifier[39,40] name="a"
                right: Literal[41,42] value=0 raw="0"
          body[1]: ExpressionStatement[43,49]
            expression: AssignmentExpression[43,48] operator="="
              left: Identifier[43,44] name="b"
              right: BinaryExpression[45,48] operator="|"
                left: Identifier[45,46] name="b"
                right: Literal[47,48] value=0 raw="0"
          body[2]: ReturnStatement[49,59]
            argument: BinaryExpression[56,59] operator="|"
              left: Identifier[56,57] name="a"
              right: Literal[58,59] value=0 raw="0"
      body[2]: ReturnStatement[60,68]
        argument: Identifier[67,68] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  "use asm";
  function g(a) {
    a = a | 0;
    b = b | 0;
    return a | 0;
  }
  return g;
}
```

## prints {"mode":"minify"}: code

```
function f(){"use asm";function g(a){a=a|0;b=b|0;return a|0}return g}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){"use asm";return function(n){n=n|0;b=b|0;return n|0}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(){"use asm";return function(n){n=n|0;b=b|0;return n|0}}
```

## prints {"mode":"copy"}: code

```
function f(){"use asm";function g(a){a=a|0;b=b|0;return a|0}return g}
```
