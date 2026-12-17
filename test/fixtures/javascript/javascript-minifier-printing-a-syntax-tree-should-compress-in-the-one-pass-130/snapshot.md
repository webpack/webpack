## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] name[19,20] =[21,22] num[23,24] ;[24,25] return[26,32] [[33,34] ([34,35] ([35,36] name[36,37] )[37,38] =>[39,41] name[42,43] +/-[44,45] num[46,47] )[47,48] ([48,49] name[49,50] )[50,51] ,[51,52] ([53,54] ([54,55] name[55,56] )[56,57] =>[58,60] ([61,62] )[62,63] =>[64,66] name[67,68] )[68,69] ([69,70] name[70,71] )[71,72] ,[72,73] ([74,75] function[75,83] ([84,85] )[85,86] {[87,88] return[89,95] this[96,100] }[101,102] )[102,103] ([103,104] )[104,105] ,[105,106] ([107,108] function[108,116] name[117,118] ([118,119] )[119,120] {[121,122] return[123,129] name[130,131] }[132,133] )[133,134] ([134,135] )[135,136] ,[136,137] ([138,139] name[139,144] ([145,146] )[146,147] =>[148,150] num[151,152] )[152,153] ([153,154] )[154,155] ,[155,156] ([157,158] ([158,159] name[159,160] )[160,161] =>[162,164] name[165,166] )[166,167] ([167,168] name[168,169] ,[169,170] name[171,172] )[172,173] ,[173,174] ([175,176] ([176,177] )[177,178] =>[179,181] num[182,183] )[183,184] ?.[184,186] ([186,187] )[187,188] ][188,189] }[190,191] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body: FunctionDeclaration[0,191]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,191]
      body[0]: ExpressionStatement[19,25]
        expression: AssignmentExpression[19,24] operator="="
          left: Identifier[19,20] name="a"
          right: Literal[23,24] value=2 raw="2"
      body[1]: ReturnStatement[26,189]
        argument: ArrayExpression[33,189]
          elements[0]: CallExpression[34,51]
            callee: ArrowFunctionExpression[35,47] expression
              params: Identifier[36,37] name="x"
              body: BinaryExpression[42,47] operator="+"
                left: Identifier[42,43] name="x"
                right: Literal[46,47] value=1 raw="1"
            arguments: Identifier[49,50] name="a"
          elements[1]: CallExpression[53,72]
            callee: ArrowFunctionExpression[54,68] expression
              params: Identifier[55,56] name="x"
              body: ArrowFunctionExpression[61,68] expression
                body: Identifier[67,68] name="x"
            arguments: Identifier[70,71] name="b"
          elements[2]: CallExpression[74,105]
            callee: FunctionExpression[75,102]
              body: BlockStatement[87,102]
                body: ReturnStatement[89,100]
                  argument: ThisExpression[96,100]
          elements[3]: CallExpression[107,136]
            callee: FunctionExpression[108,133]
              id: Identifier[117,118] name="n"
              body: BlockStatement[121,133]
                body: ReturnStatement[123,131]
                  argument: Identifier[130,131] name="n"
          elements[4]: CallExpression[138,155]
            callee: ArrowFunctionExpression[139,152] expression async
              body: Literal[151,152] value=1 raw="1"
          elements[5]: CallExpression[157,173]
            callee: ArrowFunctionExpression[158,166] expression
              params: Identifier[159,160] name="x"
              body: Identifier[165,166] name="x"
            arguments[0]: Identifier[168,169] name="b"
            arguments[1]: Identifier[171,172] name="b"
          elements[6]: ChainExpression[175,188]
            expression: CallExpression[175,188] optional
              callee: ArrowFunctionExpression[176,183] expression
                body: Literal[182,183] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  a = 2;
  return [
    ((x) => x + 1)(a),
    ((x) => () => x)(b),
    function () {
      return this;
    }(),
    function n() {
      return n;
    }(),
    (async () => 1)(),
    ((x) => x)(b, b),
    (() => 1)?.()
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){a=2;return[(x=>x+1)(a),(x=>()=>x)(b),function(){return this}(),function n(){return n}(),(async()=>1)(),(x=>x)(b,b),(()=>1)?.()]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,t){return[3,(n=>()=>n)(t),function(){return this}(),function n(){return n}(),(async()=>1)(),t,1]}
```

## prints {"mode":"copy"}: code

```
function f(a, b) { a = 2; return [((x) => x + 1)(a), ((x) => () => x)(b), (function () { return this })(), (function n() { return n })(), (async () => 1)(), ((x) => x)(b, b), (() => 1)?.()] }
```
