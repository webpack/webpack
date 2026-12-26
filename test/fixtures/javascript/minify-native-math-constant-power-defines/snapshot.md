## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,16] .[16,17] name[17,20] ([20,21] name[21,25] .[25,26] name[26,28] ,[28,29] name[30,34] .[34,35] name[35,36] )[36,37] )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,38]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,37]
        callee: MemberExpression[12,20]
          object: Identifier[12,16] name="Math"
          property: Identifier[17,20] name="pow"
        arguments[0]: MemberExpression[21,28]
          object: Identifier[21,25] name="Math"
          property: Identifier[26,28] name="PI"
        arguments[1]: MemberExpression[30,36]
          object: Identifier[30,34] name="Math"
          property: Identifier[35,36] name="E"
```

## prints {"mode":"beautify"}: code

```
console.log(Math.pow(Math.PI, Math.E));
```

## prints {"mode":"minify"}: code

```
console.log(Math.pow(Math.PI,Math.E));
```

## prints {"mode":"minify","ecma":2020,"compress":{"global_defs":{"Math":"bad"}},"mangle":false}: code

```
console.log(`bad`.pow(`bad`.PI,`bad`.E));
```

## prints {"mode":"minify","ecma":2020,"compress":{"global_defs":{"Math.pow":"bad"}},"mangle":false}: code

```
console.log(`bad`(Math.PI,Math.E));
```

## prints {"mode":"copy"}: code

```
console.log(Math.pow(Math.PI, Math.E));

```
