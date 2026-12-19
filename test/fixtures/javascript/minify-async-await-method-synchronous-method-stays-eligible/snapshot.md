## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] name[14,15] ([15,16] )[16,17] {[18,19] return[20,26] name[27,28] ([28,29] )[29,30] ;[30,31] }[32,33] }[34,35] .[35,36] name[36,37] ([37,38] )[38,39] )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: CallExpression[0,40]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,39]
        callee: MemberExpression[12,37]
          object: ObjectExpression[12,35]
            properties: Property[14,33] method kind="init"
              key: Identifier[14,15] name="p"
              value: FunctionExpression[15,33]
                body: BlockStatement[18,33]
                  body: ReturnStatement[20,31]
                    argument: CallExpression[27,30]
                      callee: Identifier[27,28] name="x"
          property: Identifier[36,37] name="p"
```

## prints {"mode":"beautify"}: code

```
console.log(
  {
    p() {
      return x();
    },
  }.p()
);
```

## prints {"mode":"minify"}: code

```
console.log({p(){return x()}}.p());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
console.log(x());
```

## prints {"mode":"copy"}: code

```
console.log({ p() { return x(); } }.p());

```
