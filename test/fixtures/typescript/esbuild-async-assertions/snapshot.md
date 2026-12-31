## blanks: code

```
function f(async ) { g(async           ) }
async as => as;
async satisfies => satisfies;

```

## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[17,18] {[19,20] name[21,22] ([22,23] name[23,28] )[39,40] }[41,42] name[43,48] name[49,51] =>[52,54] name[55,57] ;[57,58] name[59,64] name[65,74] =>[75,77] name[78,87] ;[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,16] name="async"
    body: BlockStatement[19,42]
      body: ExpressionStatement[21,40]
        expression: CallExpression[21,40]
          callee: Identifier[21,22] name="g"
          arguments: Identifier[23,28] name="async"
  body[1]: ExpressionStatement[43,58]
    expression: ArrowFunctionExpression[43,57] expression async
      params: Identifier[49,51] name="as"
      body: Identifier[55,57] name="as"
  body[2]: ExpressionStatement[59,88]
    expression: ArrowFunctionExpression[59,87] expression async
      params: Identifier[65,74] name="satisfies"
      body: Identifier[78,87] name="satisfies"
```

## prints {"mode":"beautify"}: code

```
function f(async) {
  g(async);
}
async (as) => as;
async (satisfies) => satisfies;
```

## prints {"mode":"minify"}: code

```
function f(async){g(async)}async as=>as;async satisfies=>satisfies;
```

## prints {"mode":"copy"}: code

```
function f(async ) { g(async           ) }
async as => as;
async satisfies => satisfies;

```

## writes TypeScript's nodes: tree

```
Program[0,89] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,17] name="async" optional
    body: BlockStatement[19,42]
      body: ExpressionStatement[21,40]
        expression: CallExpression[21,40]
          callee: Identifier[21,22] name="g"
          arguments: TSAsExpression[23,39]
            expression: Identifier[23,28] name="async"
            typeAnnotation: TSBooleanKeyword[32,39]
  body[1]: ExpressionStatement[43,58]
    expression: ArrowFunctionExpression[43,57] expression async
      params: Identifier[49,51] name="as"
      body: Identifier[55,57] name="as"
  body[2]: ExpressionStatement[59,88]
    expression: ArrowFunctionExpression[59,87] expression async
      params: Identifier[65,74] name="satisfies"
      body: Identifier[78,87] name="satisfies"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function f(async?) {
  g(async as boolean);
}
async (as) => as;
async (satisfies) => satisfies;
```

## prints {"typescript":true,"mode":"minify"}: code

```
function f(async?){g(async as boolean)}async as=>as;async satisfies=>satisfies;
```
