## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] name[13,18] name[19,20] ([20,21] )[21,22] {[23,24] return[25,31] name[32,33] ([33,34] )[34,35] ;[35,36] }[37,38] }[38,39] .[39,40] name[40,41] ([41,42] )[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,43]
        callee: MemberExpression[12,41]
          object: ObjectExpression[12,39]
            properties: Property[13,38] method kind="init"
              key: Identifier[19,20] name="p"
              value: FunctionExpression[20,38] async
                body: BlockStatement[23,38]
                  body: ReturnStatement[25,36]
                    argument: CallExpression[32,35]
                      callee: Identifier[32,33] name="x"
          property: Identifier[40,41] name="p"
```

## prints {"mode":"beautify"}: code

```
console.log(
  {
    async p() {
      return x();
    },
  }.p()
);
```

## prints {"mode":"minify"}: code

```
console.log({async p(){return x()}}.p());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
console.log((async()=>x())());
```

## prints {"mode":"copy"}: code

```
console.log({async p() { return x(); }}.p());

```
