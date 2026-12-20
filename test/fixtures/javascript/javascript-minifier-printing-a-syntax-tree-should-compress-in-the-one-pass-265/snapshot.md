## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] string[13,22|14,21]="use asm" ;[22,23] function[23,31] name[32,33] ([33,34] name[34,35] )[35,36] {[36,37] name[37,38] =[38,39] name[39,40] |[40,41] num[41,42] ;[42,43] if[43,45] ([45,46] name[46,47] )[47,48] {[48,49] name[49,50] =[50,51] name[51,52] +/-[52,53] num[53,54] |[54,55] num[55,56] ;[56,57] name[57,58] =[58,59] ([59,60] num[60,61] ,[61,62] name[62,63] +/-[63,64] num[64,65] )[65,66] |[66,67] num[67,68] }[68,69] return[69,75] name[76,77] |[77,78] num[78,79] }[79,80] return[80,86] name[87,88] }[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: FunctionDeclaration[0,89]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,89]
      body[0]: ExpressionStatement[13,23] directive="use asm"
        expression: Literal[13,22] value="use asm" raw="\"use asm\""
      body[1]: FunctionDeclaration[23,80]
        id: Identifier[32,33] name="f"
        params: Identifier[34,35] name="a"
        body: BlockStatement[36,80]
          body[0]: ExpressionStatement[37,43]
            expression: AssignmentExpression[37,42] operator="="
              left: Identifier[37,38] name="a"
              right: BinaryExpression[39,42] operator="|"
                left: Identifier[39,40] name="a"
                right: Literal[41,42] value=0 raw="0"
          body[1]: IfStatement[43,69]
            test: Identifier[46,47] name="a"
            consequent: BlockStatement[48,69]
              body[0]: ExpressionStatement[49,57]
                expression: AssignmentExpression[49,56] operator="="
                  left: Identifier[49,50] name="a"
                  right: BinaryExpression[51,56] operator="|"
                    left: BinaryExpression[51,54] operator="+"
                      left: Identifier[51,52] name="a"
                      right: Literal[53,54] value=1 raw="1"
                    right: Literal[55,56] value=0 raw="0"
              body[1]: ExpressionStatement[57,68]
                expression: AssignmentExpression[57,68] operator="="
                  left: Identifier[57,58] name="a"
                  right: BinaryExpression[59,68] operator="|"
                    left: SequenceExpression[60,65]
                      expressions[0]: Literal[60,61] value=0 raw="0"
                      expressions[1]: BinaryExpression[62,65] operator="+"
                        left: Identifier[62,63] name="a"
                        right: Literal[64,65] value=2 raw="2"
                    right: Literal[67,68] value=0 raw="0"
          body[2]: ReturnStatement[69,79]
            argument: BinaryExpression[76,79] operator="|"
              left: Identifier[76,77] name="a"
              right: Literal[78,79] value=0 raw="0"
      body[2]: ReturnStatement[80,88]
        argument: Identifier[87,88] name="f"
```

## prints {"mode":"beautify"}: code

```
function m() {
  "use asm";
  function f(a) {
    a = a | 0;
    if (a) {
      a = a + 1 | 0;
      a = (0, a + 2) | 0;
    }
    return a | 0;
  }
  return f;
}
```

## prints {"mode":"minify"}: code

```
function m(){"use asm";function f(a){a=a|0;if(a){a=a+1|0;a=(0,a+2)|0}return a|0}return f}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){"use asm";return function(a){if(a=a|0){a=a+1|0;a=(0,a+2)|0}return a|0}}
```

## prints {"mode":"copy"}: code

```
function m(){"use asm";function f(a){a=a|0;if(a){a=a+1|0;a=(0,a+2)|0}return a|0}return f}
```
