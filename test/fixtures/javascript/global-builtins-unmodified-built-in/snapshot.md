## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,16] .[16,17] name[17,20] ([20,21] +/-[21,22] num[22,23] )[23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: CallExpression[0,25]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,24]
        callee: MemberExpression[12,20]
          object: Identifier[12,16] name="Math"
          property: Identifier[17,20] name="abs"
        arguments: UnaryExpression[21,23] prefix operator="-"
          argument: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
console.log(1);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
console.log(1);
```
