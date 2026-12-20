## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] name[11,12] =>[13,15] name[16,17] =>[18,20] name[21,22] =>[23,25] {[26,27] return[30,36] num[37,38] ;[38,39] }[40,41] ;[41,42] const[44,49] name[50,53] =[54,55] ([56,57] name[57,58] ,[58,59] name[60,61] )[61,62] =>[63,65] name[66,67] =>[68,70] name[71,72] =>[73,75] {[76,77] return[80,86] num[87,88] ;[88,89] }[90,91] ;[91,92] const[94,99] name[100,103] =[104,105] name[106,107] =>[108,110] name[111,112] =>[113,115] name[116,117] =>[118,120] name[121,122] +/-[123,124] name[125,126] +/-[127,128] name[129,130] const[132,137] name[138,140] =[141,142] name[143,148] =>[149,151] name[152,156] =>[157,159] name[160,166] =>[167,169] {[170,171] return[174,180] name[181,185] ([185,186] name[186,192] )[192,193] }[194,195] const[197,202] name[203,213] =[214,215] name[216,223] =>[224,226] ([227,228] name[228,231] ,[231,232] name[233,236] ,[236,237] name[238,242] )[242,243] =>[244,246] {[247,248] comment[251,257|253,257|251,253]// }[258,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,8] name="fn"
      init: ArrowFunctionExpression[11,41] expression
        params: Identifier[11,12] name="b"
        body: ArrowFunctionExpression[16,41] expression
          params: Identifier[16,17] name="c"
          body: ArrowFunctionExpression[21,41]
            params: Identifier[21,22] name="d"
            body: BlockStatement[26,41]
              body: ReturnStatement[30,39]
                argument: Literal[37,38] value=3 raw="3"
  body[1]: VariableDeclaration[44,92] kind="const"
    declarations: VariableDeclarator[50,91]
      id: Identifier[50,53] name="foo"
      init: ArrowFunctionExpression[56,91] expression
        params[0]: Identifier[57,58] name="a"
        params[1]: Identifier[60,61] name="b"
        body: ArrowFunctionExpression[66,91] expression
          params: Identifier[66,67] name="c"
          body: ArrowFunctionExpression[71,91]
            params: Identifier[71,72] name="d"
            body: BlockStatement[76,91]
              body: ReturnStatement[80,89]
                argument: Literal[87,88] value=3 raw="3"
  body[2]: VariableDeclaration[94,130] kind="const"
    declarations: VariableDeclarator[100,130]
      id: Identifier[100,103] name="bar"
      init: ArrowFunctionExpression[106,130] expression
        params: Identifier[106,107] name="a"
        body: ArrowFunctionExpression[111,130] expression
          params: Identifier[111,112] name="b"
          body: ArrowFunctionExpression[116,130] expression
            params: Identifier[116,117] name="c"
            body: BinaryExpression[121,130] operator="+"
              left: BinaryExpression[121,126] operator="+"
                left: Identifier[121,122] name="a"
                right: Identifier[125,126] name="b"
              right: Identifier[129,130] name="c"
  body[3]: VariableDeclaration[132,195] kind="const"
    declarations: VariableDeclarator[138,195]
      id: Identifier[138,140] name="mw"
      init: ArrowFunctionExpression[143,195] expression
        params: Identifier[143,148] name="store"
        body: ArrowFunctionExpression[152,195] expression
          params: Identifier[152,156] name="next"
          body: ArrowFunctionExpression[160,195]
            params: Identifier[160,166] name="action"
            body: BlockStatement[170,195]
              body: ReturnStatement[174,193]
                argument: CallExpression[181,193]
                  callee: Identifier[181,185] name="next"
                  arguments: Identifier[186,192] name="action"
  body[4]: VariableDeclaration[197,260] kind="const"
    declarations: VariableDeclarator[203,259]
      id: Identifier[203,213] name="middleware"
      init: ArrowFunctionExpression[216,259] expression
        params: Identifier[216,223] name="options"
        body: ArrowFunctionExpression[227,259]
          params[0]: Identifier[228,231] name="req"
          params[1]: Identifier[233,236] name="res"
          params[2]: Identifier[238,242] name="next"
          body: BlockStatement[247,259]
```

## prints {"mode":"beautify"}: code

```
const fn = (b) => (c) => (d) => 3;

const foo = (a, b) => (c) => (d) => 3;

const bar = (a) => (b) => (c) => a + b + c;

const mw = (store) => (next) => (action) => next(action);

const middleware = (options) => (req, res, next) => {};
```

## prints {"mode":"minify"}: code

```
const fn=b=>c=>d=>3;const foo=(a,b)=>c=>d=>3;const bar=a=>b=>c=>a+b+c;const mw=store=>next=>action=>next(action);const middleware=options=>(req,res,next)=>{};
```

## prints {"mode":"copy"}: code

```
const fn = b => c => d => {
  return 3;
};

const foo = (a, b) => c => d => {
  return 3;
};

const bar = a => b => c => a + b + c

const mw = store => next => action => {
  return next(action)
}

const middleware = options => (req, res, next) => {
  // ...
};

```
