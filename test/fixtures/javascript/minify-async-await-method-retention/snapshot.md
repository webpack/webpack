## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] *[26,27] name[27,28] ([28,29] )[29,30] {[31,32] return[49,55] name[56,57] ([57,58] )[58,59] ;[59,60] }[73,74] }[83,84] .[84,85] name[85,86] ([86,87] )[87,88] )[88,89] ;[89,90] name[99,106] .[106,107] name[107,110] ([110,111] {[111,112] name[125,130] name[131,132] ([132,133] )[133,134] {[135,136] return[153,159] name[160,165] name[166,167] ([167,168] )[168,169] ;[169,170] }[183,184] }[193,194] .[194,195] name[195,196] ([196,197] )[197,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: ExpressionStatement[0,90]
    expression: CallExpression[0,89]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,88]
        callee: MemberExpression[12,86]
          object: ObjectExpression[12,84]
            properties: Property[26,74] method kind="init"
              key: Identifier[27,28] name="p"
              value: FunctionExpression[28,74] generator
                body: BlockStatement[31,74]
                  body: ReturnStatement[49,60]
                    argument: CallExpression[56,59]
                      callee: Identifier[56,57] name="x"
          property: Identifier[85,86] name="p"
  body[1]: ExpressionStatement[99,200]
    expression: CallExpression[99,199]
      callee: MemberExpression[99,110]
        object: Identifier[99,106] name="console"
        property: Identifier[107,110] name="log"
      arguments: CallExpression[111,198]
        callee: MemberExpression[111,196]
          object: ObjectExpression[111,194]
            properties: Property[125,184] method kind="init"
              key: Identifier[131,132] name="p"
              value: FunctionExpression[132,184] async
                body: BlockStatement[135,184]
                  body: ReturnStatement[153,170]
                    argument: AwaitExpression[160,169]
                      argument: CallExpression[166,169]
                        callee: Identifier[166,167] name="x"
          property: Identifier[195,196] name="p"
```

## prints {"mode":"beautify"}: code

```
console.log(
  {
    * p() {
      return x();
    },
  }.p()
);
console.log(
  {
    async p() {
      return await x();
    },
  }.p()
);
```

## prints {"mode":"minify"}: code

```
console.log({*p(){return x()}}.p());console.log({async p(){return await x()}}.p());
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
console.log({*p(){return x()}}.p()),console.log({async p(){return await x()}}.p());
```

## prints {"mode":"copy"}: code

```
console.log({
            *p() {
                return x();
            }
        }.p());
        console.log({
            async p() {
                return await x();
            }
        }.p());

```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020}: code

```
console.log({*p(){return x()}}.p()),console.log((async()=>await x())());
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"ecma":2020}: code

```
console.log({*p(){return x()}}.p()),console.log({async p(){return await x()}}.p());
```
