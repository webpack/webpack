## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] for[25,28] name[29,34] ([35,36] name[36,39] name[40,42] name[43,56] )[56,57] {[58,59] name[64,71] .[71,72] name[72,75] ([75,76] name[76,79] )[79,80] ;[80,81] }[84,85] for[88,91] name[92,97] ([98,99] name[99,102] name[103,105] name[106,124] ([124,125] )[125,126] )[126,127] {[128,129] name[134,141] .[141,142] name[142,145] ([145,146] name[146,149] )[149,150] ;[150,151] }[154,155] }[156,157] ([159,160] name[160,165] ([166,167] )[167,168] =>[169,171] {[172,173] for[176,179] name[180,185] ([186,187] name[187,190] name[191,193] name[194,207] )[207,208] {[209,210] name[215,222] .[222,223] name[223,226] ([226,227] name[227,230] )[230,231] ;[231,232] }[235,236] for[239,242] name[243,248] ([249,250] const[250,255] name[256,257] name[258,260] name[261,275] ([275,276] )[276,277] )[277,278] {[279,280] name[285,286] ;[286,287] }[290,291] }[292,293] )[293,294] ([294,295] )[295,296] ;[296,297] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
  body[0]: FunctionDeclaration[0,157] async
    id: Identifier[15,18] name="foo"
    body: BlockStatement[21,157]
      body[0]: ForOfStatement[25,85] await
        left: Identifier[36,39] name="num"
        right: Identifier[43,56] name="asyncIterable"
        body: BlockStatement[58,85]
          body: ExpressionStatement[64,81]
            expression: CallExpression[64,80]
              callee: MemberExpression[64,75]
                object: Identifier[64,71] name="console"
                property: Identifier[72,75] name="log"
              arguments: Identifier[76,79] name="num"
      body[1]: ForOfStatement[88,155] await
        left: Identifier[99,102] name="num"
        right: CallExpression[106,126]
          callee: Identifier[106,124] name="asyncGeneratorFunc"
        body: BlockStatement[128,155]
          body: ExpressionStatement[134,151]
            expression: CallExpression[134,150]
              callee: MemberExpression[134,145]
                object: Identifier[134,141] name="console"
                property: Identifier[142,145] name="log"
              arguments: Identifier[146,149] name="num"
  body[1]: ExpressionStatement[159,297]
    expression: CallExpression[159,296]
      callee: ArrowFunctionExpression[160,293] async
        body: BlockStatement[172,293]
          body[0]: ForOfStatement[176,236] await
            left: Identifier[187,190] name="num"
            right: Identifier[194,207] name="asyncIterable"
            body: BlockStatement[209,236]
              body: ExpressionStatement[215,232]
                expression: CallExpression[215,231]
                  callee: MemberExpression[215,226]
                    object: Identifier[215,222] name="console"
                    property: Identifier[223,226] name="log"
                  arguments: Identifier[227,230] name="num"
          body[1]: ForOfStatement[239,291] await
            left: VariableDeclaration[250,257] kind="const"
              declarations: VariableDeclarator[256,257]
                id: Identifier[256,257] name="x"
            right: CallExpression[261,277]
              callee: Identifier[261,275] name="delegate_yield"
            body: BlockStatement[279,291]
              body: ExpressionStatement[285,287]
                expression: Identifier[285,286] name="x"
```

## prints {"mode":"beautify"}: code

```
async function foo() {
  for await (num of asyncIterable) {
    console.log(num);
  }
  for await (num of asyncGeneratorFunc()) {
    console.log(num);
  }
}

(
  async () => {
    for await (num of asyncIterable) {
      console.log(num);
    }
    for await (const x of delegate_yield()) {
      x;
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
async function foo(){for await(num of asyncIterable){console.log(num)}for await(num of asyncGeneratorFunc()){console.log(num)}}(async()=>{for await(num of asyncIterable){console.log(num)}for await(const x of delegate_yield()){x}})();
```

## prints {"mode":"copy"}: code

```
async function foo() {
  for await (num of asyncIterable) {
    console.log(num);
  }
  for await (num of asyncGeneratorFunc()) {
    console.log(num);
  }
}

(async () => {
  for await (num of asyncIterable) {
    console.log(num);
  }
  for await (const x of delegate_yield()) {
    x;
  }
})();

```
