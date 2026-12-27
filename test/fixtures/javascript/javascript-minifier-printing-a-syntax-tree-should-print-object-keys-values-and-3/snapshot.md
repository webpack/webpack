## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] {[24,25] ...[25,28] {[28,29] name[29,30] :[30,31] num[31,32] }[32,33] }[33,34] )[34,35] .[35,36] name[36,40] ([40,41] )[41,42] ,[42,43] name[44,50] .[50,51] name[51,55] ([55,56] {[56,57] name[57,60] name[61,62] ([62,63] )[63,64] {[64,65] return[65,71] num[72,73] }[73,74] }[74,75] )[75,76] .[76,77] name[77,81] ([81,82] )[82,83] ,[83,84] name[85,91] .[91,92] name[92,96] ([96,97] {[97,98] name[98,99] ([99,100] )[100,101] {[101,102] }[102,103] }[103,104] )[104,105] .[105,106] name[106,110] ([110,111] )[111,112] )[112,113] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body: ExpressionStatement[0,113]
    expression: CallExpression[0,113]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,42]
        callee: MemberExpression[12,40]
          object: CallExpression[12,35]
            callee: MemberExpression[12,23]
              object: Identifier[12,18] name="Object"
              property: Identifier[19,23] name="keys"
            arguments: ObjectExpression[24,34]
              properties: SpreadElement[25,33]
                argument: ObjectExpression[28,33]
                  properties: Property[29,32] kind="init"
                    key: Identifier[29,30] name="a"
                    value: Literal[31,32] value=1 raw="1"
          property: Identifier[36,40] name="join"
      arguments[1]: CallExpression[44,83]
        callee: MemberExpression[44,81]
          object: CallExpression[44,76]
            callee: MemberExpression[44,55]
              object: Identifier[44,50] name="Object"
              property: Identifier[51,55] name="keys"
            arguments: ObjectExpression[56,75]
              properties: Property[57,74] kind="get"
                key: Identifier[61,62] name="a"
                value: FunctionExpression[62,74]
                  body: BlockStatement[64,74]
                    body: ReturnStatement[65,73]
                      argument: Literal[72,73] value=1 raw="1"
          property: Identifier[77,81] name="join"
      arguments[2]: CallExpression[85,112]
        callee: MemberExpression[85,110]
          object: CallExpression[85,105]
            callee: MemberExpression[85,96]
              object: Identifier[85,91] name="Object"
              property: Identifier[92,96] name="keys"
            arguments: ObjectExpression[97,104]
              properties: Property[98,103] method kind="init"
                key: Identifier[98,99] name="a"
                value: FunctionExpression[99,103]
                  body: BlockStatement[101,103]
          property: Identifier[106,110] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(
  Object.keys({ ...{ a: 1 } }).join(),
  Object.keys({
    get a() {
      return 1;
    },
  })
    .join(),
  Object.keys({ a() {} }).join()
);
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys({...{a:1}}).join(),Object.keys({get a(){return 1}}).join(),Object.keys({a(){}}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(Object.keys({a:1}).join(),"a","a");
```

## prints {"mode":"copy"}: code

```
console.log(Object.keys({...{a:1}}).join(), Object.keys({get a(){return 1}}).join(), Object.keys({a(){}}).join())
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(Object.keys({a:1}).join(),"a","a");
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
console.log(Object.keys({a:1}).join(),Object.keys({get a(){return 1}}).join(),Object.keys({a(){}}).join());
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"nativeKeys"}}: code

```
console.log("a","a","a");
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"nativeKeys"}}: check

```
{"profiles":80,"actualScript":40,"actualModule":40,"recovered":true}
```
