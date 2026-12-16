## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,18|13,17]="1234" .[18,19] name[19,20] +/-[20,21] num[21,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: CallExpression[0,23]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: BinaryExpression[12,22] operator="+"
        left: MemberExpression[12,20]
          object: Literal[12,18] value="1234" raw="\"1234\""
          property: Identifier[19,20] name="a"
        right: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log("1234".a + 1);
```

## prints {"mode":"minify"}: code

```
console.log("1234".a+1);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true}}: code

```
console.log(`1234`.a+1);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true,"pristineGlobals":false}}: code

```
console.log(`1234`.a+1);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true,"global_defs":{"other":1}}}: code

```
console.log(`1234`.a+1);
```

## prints {"mode":"copy"}: code

```
console.log("1234".a+1)

```
