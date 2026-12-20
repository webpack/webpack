## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,24] =[25,26] name[27,28] ;[28,29] name[30,37] .[37,38] name[38,41] ([41,42] typeof[42,48] [[49,50] ][50,51] .[51,52] name[52,59] ([59,60] )[60,61] )[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,28] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,24] name="valueOf"
      right: Identifier[27,28] name="g"
  body[1]: ExpressionStatement[30,63]
    expression: CallExpression[30,62]
      callee: MemberExpression[30,41]
        object: Identifier[30,37] name="console"
        property: Identifier[38,41] name="log"
      arguments: UnaryExpression[42,61] prefix operator="typeof"
        argument: CallExpression[49,61]
          callee: MemberExpression[49,59]
            object: ArrayExpression[49,51]
            property: Identifier[52,59] name="valueOf"
```

## prints {"mode":"beautify"}: code

```
Object.prototype.valueOf = g;
console.log(typeof [].valueOf());
```

## prints {"mode":"minify"}: code

```
Object.prototype.valueOf=g;console.log(typeof[].valueOf());
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026,"unsafe":true},"mangle":{"toplevel":false}}: code

```
Object.prototype.valueOf=g,console.log(typeof[].valueOf());
```

## prints {"mode":"copy"}: code

```
Object.prototype.valueOf = g;
console.log(typeof [].valueOf());

```
